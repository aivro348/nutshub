<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/auth_helper.php';
require_admin_auth();

$maxBytes = 5 * 1024 * 1024; // 5 MB limit
$allowedExts = ['jpg', 'jpeg', 'png', 'webp', 'gif'];

$uploadsDir = __DIR__ . '/../uploads';
if (!file_exists($uploadsDir)) {
    @mkdir($uploadsDir, 0755, true);
}
$rootUploadsDir = __DIR__ . '/../../uploads';
if (!file_exists($rootUploadsDir)) {
    @mkdir($rootUploadsDir, 0755, true);
}

// 1. Multipart Form Upload
if (isset($_FILES['image']) || isset($_FILES['file'])) {
    $fileObj = $_FILES['image'] ?? $_FILES['file'];
    if ($fileObj['error'] === UPLOAD_ERR_OK) {
        if ($fileObj['size'] > $maxBytes) {
            http_response_code(413);
            echo json_encode(["success" => false, "error" => "Image exceeds 5MB limit"]);
            exit();
        }
        $raw = file_get_contents($fileObj['tmp_name']);
        if ($raw === false || @getimagesizefromstring($raw) === false) {
            http_response_code(400);
            echo json_encode(["success" => false, "error" => "Invalid image file"]);
            exit();
        }
        $ext = strtolower(pathinfo($fileObj['name'], PATHINFO_EXTENSION) ?: 'png');
        if (!in_array($ext, $allowedExts, true)) {
            $ext = 'png';
        }
        $filename = 'prod_' . time() . '_' . rand(1000, 9999) . '.' . $ext;
        $targetFile = $uploadsDir . '/' . $filename;
        $rootTargetFile = $rootUploadsDir . '/' . $filename;

        if (move_uploaded_file($fileObj['tmp_name'], $targetFile)) {
            @copy($targetFile, $rootTargetFile);
            echo json_encode([
                "success" => true,
                "url" => "/uploads/" . $filename,
                "message" => "Image uploaded successfully"
            ]);
            exit();
        }
    }
}

// 2. Base64 JSON Upload
$input = json_decode(file_get_contents("php://input"), true);
if (isset($input['image']) && strpos($input['image'], 'data:image/') === 0) {
    $dataUrl = $input['image'];
    $parts = explode(';', $dataUrl, 2);
    if (count($parts) === 2 && strpos($parts[1], ',') !== false) {
        $type = $parts[0];
        list(, $b64) = explode(',', $parts[1], 2);
        $data = base64_decode($b64, true);

        if ($data === false || strlen($data) > $maxBytes || @getimagesizefromstring($data) === false) {
            http_response_code(400);
            echo json_encode(["success" => false, "error" => "Invalid or oversized image data"]);
            exit();
        }

        $ext = 'png';
        if (strpos($type, 'jpeg') !== false || strpos($type, 'jpg') !== false) $ext = 'jpg';
        elseif (strpos($type, 'webp') !== false) $ext = 'webp';
        elseif (strpos($type, 'gif') !== false) $ext = 'gif';

        $filename = 'prod_' . time() . '_' . rand(1000, 9999) . '.' . $ext;
        $targetFile = $uploadsDir . '/' . $filename;
        $rootTargetFile = $rootUploadsDir . '/' . $filename;

        if (file_put_contents($targetFile, $data) !== false) {
            @copy($targetFile, $rootTargetFile);
            echo json_encode([
                "success" => true,
                "url" => "/uploads/" . $filename,
                "message" => "Image uploaded successfully"
            ]);
            exit();
        }
    }
}

http_response_code(400);
echo json_encode(["success" => false, "error" => "No valid image uploaded"]);
?>
