<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$uploadsDir = __DIR__ . '/../uploads';
if (!file_exists($uploadsDir)) {
    @mkdir($uploadsDir, 0777, true);
}
$rootUploadsDir = __DIR__ . '/../../uploads';
if (!file_exists($rootUploadsDir)) {
    @mkdir($rootUploadsDir, 0777, true);
}

// 1. Multipart Form Upload
if (isset($_FILES['image']) || isset($_FILES['file'])) {
    $fileObj = $_FILES['image'] ?? $_FILES['file'];
    if ($fileObj['error'] === UPLOAD_ERR_OK) {
        $ext = pathinfo($fileObj['name'], PATHINFO_EXTENSION);
        if (!$ext) $ext = 'png';
        $ext = strtolower($ext);
        $allowed = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'svg'];
        if (!in_array($ext, $allowed)) {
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
if (isset($input['image']) && strpos($input['image'], 'data:image') === 0) {
    $dataUrl = $input['image'];
    list($type, $data) = explode(';', $dataUrl);
    list(, $data)      = explode(',', $data);
    $data = base64_decode($data);
    
    $ext = 'png';
    if (strpos($type, 'jpeg') !== false || strpos($type, 'jpg') !== false) $ext = 'jpg';
    if (strpos($type, 'webp') !== false) $ext = 'webp';
    if (strpos($type, 'svg') !== false) $ext = 'svg';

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

echo json_encode(["success" => false, "error" => "No valid image uploaded"]);
?>
