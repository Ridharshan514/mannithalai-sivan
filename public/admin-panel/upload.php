<?php
/**
 * Secure AJAX Media Upload Endpoint — Manniththalai Sivan Kovil CMS
 * Converts images to WebP with GD, strips EXIF, validates MIME types.
 */

$backendDir = null;
if (file_exists(dirname(__DIR__, 1) . '/backend/config.php')) {
    $backendDir = dirname(__DIR__, 1) . '/backend';
} elseif (file_exists(dirname(__DIR__, 2) . '/backend/config.php')) {
    $backendDir = dirname(__DIR__, 2) . '/backend';
} else {
    $backendDir = __DIR__ . '/../../backend';
}

require_once $backendDir . '/config.php';
require_once $backendDir . '/auth_helper.php';

header('Content-Type: application/json; charset=utf-8');

if (!Auth::check()) {
    http_response_code(401);
    echo json_encode(['success' => false, 'error' => 'Unauthorized access.']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed.']);
    exit;
}

// Check CSRF
$token = $_POST['csrf_token'] ?? $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
if (!Auth::verifyCsrf($token)) {
    http_response_code(403);
    echo json_encode(['success' => false, 'error' => 'Invalid or expired CSRF token.']);
    exit;
}

if (!isset($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
    $errCode = $_FILES['file']['error'] ?? 'No file';
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Upload failed with error code: ' . $errCode]);
    exit;
}

$file = $_FILES['file'];
$finfo = new finfo(FILEINFO_MIME_TYPE);
$mime = $finfo->file($file['tmp_name']);

$allowedImages = [
    'image/jpeg' => 'jpg',
    'image/png'  => 'png',
    'image/webp' => 'webp',
    'image/gif'  => 'gif'
];

$allowedVideos = [
    'video/mp4'  => 'mp4',
    'video/webm' => 'webm'
];

$isImage = array_key_exists($mime, $allowedImages);
$isVideo = array_key_exists($mime, $allowedVideos);

if (!$isImage && !$isVideo) {
    http_response_code(415);
    echo json_encode(['success' => false, 'error' => 'Unsupported file format: ' . htmlspecialchars($mime)]);
    exit;
}

// Max size validation
$maxSize = ($isVideo ? MAX_VIDEO_SIZE_MB : MAX_IMAGE_SIZE_MB) * 1024 * 1024;
if ($file['size'] > $maxSize) {
    $limitMb = $isVideo ? MAX_VIDEO_SIZE_MB : MAX_IMAGE_SIZE_MB;
    http_response_code(413);
    echo json_encode(['success' => false, 'error' => "File exceeds the allowed {$limitMb}MB limit."]);
    exit;
}

// Ensure uploads directory exists
if (!is_dir(UPLOADS_DIR)) {
    @mkdir(UPLOADS_DIR, 0755, true);
}

// Generate secure clean unique filename
$baseName = preg_replace('/[^a-zA-Z0-9_-]/', '', pathinfo($file['name'], PATHINFO_FILENAME));
if (empty($baseName)) {
    $baseName = 'upload';
}
$unique = date('Ymd_His') . '_' . bin2hex(random_bytes(4));

$destinationUrl = '';

if ($isImage && extension_loaded('gd')) {
    // Attempt WebP conversion & EXIF stripping via GD
    $targetFile = UPLOADS_DIR . '/' . $baseName . '_' . $unique . '.webp';
    $converted = false;

    try {
        $sourceImg = null;
        switch ($mime) {
            case 'image/jpeg':
                $sourceImg = @imagecreatefromjpeg($file['tmp_name']);
                break;
            case 'image/png':
                $sourceImg = @imagecreatefrompng($file['tmp_name']);
                if ($sourceImg) {
                    imagepalettetotruecolor($sourceImg);
                    imagealphablending($sourceImg, true);
                    imagesavealpha($sourceImg, true);
                }
                break;
            case 'image/webp':
                $sourceImg = @imagecreatefromwebp($file['tmp_name']);
                break;
            case 'image/gif':
                $sourceImg = @imagecreatefromgif($file['tmp_name']);
                break;
        }

        if ($sourceImg && function_exists('imagewebp')) {
            // Quality 85 gives optimal WebP compression
            if (imagewebp($sourceImg, $targetFile, 85)) {
                imagedestroy($sourceImg);
                $converted = true;
                $destinationUrl = '/uploads/' . basename($targetFile);
            }
        }
    } catch (Exception $e) {
        $converted = false;
    }

    // Fallback if GD conversion failed
    if (!$converted) {
        $ext = $allowedImages[$mime];
        $targetFile = UPLOADS_DIR . '/' . $baseName . '_' . $unique . '.' . $ext;
        if (move_uploaded_file($file['tmp_name'], $targetFile)) {
            $destinationUrl = '/uploads/' . basename($targetFile);
        }
    }
} else {
    // Standard secure move for videos or when GD is absent
    $ext = $isImage ? $allowedImages[$mime] : $allowedVideos[$mime];
    $targetFile = UPLOADS_DIR . '/' . $baseName . '_' . $unique . '.' . $ext;
    if (move_uploaded_file($file['tmp_name'], $targetFile)) {
        $destinationUrl = '/uploads/' . basename($targetFile);
    }
}

if (empty($destinationUrl)) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Failed to save uploaded file to disk. Check permissions on public/uploads/.']);
    exit;
}

Auth::logActivity($_SESSION['kovil_admin_id'], 'media_uploaded', "Uploaded {$destinationUrl}");

echo json_encode([
    'success'  => true,
    'url'      => $destinationUrl,
    'filename' => basename($destinationUrl)
]);
