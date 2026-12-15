<?php
/**
 * Shared JWT authentication & authorization helper for NutsHub PHP APIs.
 */

define('NUTSHUB_JWT_SECRET', getenv('JWT_SECRET') ?: 'NUTSHUB_JWT_SECRET_KEY_1604');

function base64url_encode($data) {
    return str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($data));
}

function base64url_decode($data) {
    $remainder = strlen($data) % 4;
    if ($remainder) {
        $data .= str_repeat('=', 4 - $remainder);
    }
    return base64_decode(strtr($data, '-_', '+/'));
}

function create_jwt($username, $role = 'admin', $ttl = 86400) {
    $header = json_encode(['typ' => 'JWT', 'alg' => 'HS256']);
    $now = time();
    $payload = json_encode([
        'user' => $username,
        'role' => $role,
        'iat' => $now,
        'exp' => $now + $ttl,
    ]);
    $h = base64url_encode($header);
    $p = base64url_encode($payload);
    $sig = hash_hmac('sha256', "$h.$p", NUTSHUB_JWT_SECRET, true);
    return "$h.$p." . base64url_encode($sig);
}

function get_bearer_token() {
    $headers = [];
    if (isset($_SERVER['HTTP_AUTHORIZATION'])) {
        $headers[] = $_SERVER['HTTP_AUTHORIZATION'];
    }
    if (isset($_SERVER['REDIRECT_HTTP_AUTHORIZATION'])) {
        $headers[] = $_SERVER['REDIRECT_HTTP_AUTHORIZATION'];
    }
    if (function_exists('apache_request_headers')) {
        $reqHeaders = apache_request_headers();
        if (isset($reqHeaders['Authorization'])) {
            $headers[] = $reqHeaders['Authorization'];
        } elseif (isset($reqHeaders['authorization'])) {
            $headers[] = $reqHeaders['authorization'];
        }
    }
    foreach ($headers as $h) {
        if (preg_match('/Bearer\s+(\S+)/i', trim($h), $matches)) {
            return $matches[1];
        }
    }
    return null;
}

function verify_jwt($token) {
    if (!$token || !is_string($token)) return null;
    $parts = explode('.', $token);
    if (count($parts) !== 3) return null;

    [$h, $p, $s] = $parts;
    $expectedSig = base64url_encode(hash_hmac('sha256', "$h.$p", NUTSHUB_JWT_SECRET, true));
    if (!hash_equals($expectedSig, $s)) {
        return null;
    }

    $payload = json_decode(base64url_decode($p), true);
    if (!is_array($payload) || empty($payload['user']) || empty($payload['exp'])) {
        return null;
    }
    if (time() >= intval($payload['exp'])) {
        return null;
    }
    return $payload;
}

function require_admin_auth() {
    $token = get_bearer_token();
    $payload = verify_jwt($token);
    if (!$payload || ($payload['role'] ?? '') !== 'admin') {
        http_response_code(401);
        echo json_encode([
            "success" => false,
            "authenticated" => false,
            "error" => "Unauthorized: valid admin session token required."
        ]);
        exit();
    }
    return $payload;
}
?>

