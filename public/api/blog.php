<?php
/**
 * Public REST API — Dynamic Blog & News Posts
 * Supports pagination, category filter, search, and single post by slug.
 */

header('Content-Type: application/json; charset=UTF-8');
header('Vary: Origin');

$allowedOrigins = array_filter(array_map('trim', explode(',', getenv('CORS_ALLOWED_ORIGIN') ?: 'https://manniththalaisivan.com,https://www.manniththalaisivan.com')));
$requestOrigin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($requestOrigin !== '') {
    $isLocalDev = (bool)preg_match('#^https?://(localhost|127\.0\.0\.1)(:\d+)?$#', $requestOrigin);
    if (in_array($requestOrigin, $allowedOrigins, true) || $isLocalDev) {
        header('Access-Control-Allow-Origin: ' . $requestOrigin);
    }
}
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Cache-Control: public, max-age=60, stale-while-revalidate=300');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$backendDir = null;
if (file_exists(dirname(__DIR__, 1) . '/backend/config.php')) {
    $backendDir = dirname(__DIR__, 1) . '/backend';
} elseif (file_exists(dirname(__DIR__, 2) . '/backend/config.php')) {
    $backendDir = dirname(__DIR__, 2) . '/backend';
} else {
    $backendDir = __DIR__ . '/../../backend';
}

require_once $backendDir . '/config.php';
require_once $backendDir . '/db.php';

$driver = Database::getActiveDriver();
$now = $driver === 'sqlite' ? "datetime('now')" : "NOW()";

// 1. Single post by slug
if (!empty($_GET['slug'])) {
    $slug = trim($_GET['slug']);
    $post = Database::fetchOne(
        "SELECT id, slug, title_en, title_ta, excerpt_en, excerpt_ta, content_en, content_ta, featured_image, 
                video_type, video_url, category, tags, author_en, author_ta, read_time_min, status, published_at, 
                meta_title, meta_description, og_image 
         FROM blog_posts 
         WHERE slug = ? AND (status = 'published' OR (status = 'scheduled' AND published_at <= {$now}))",
        [$slug]
    );

    if (!$post) {
        http_response_code(404);
        echo json_encode(['error' => 'Post not found'], JSON_UNESCAPED_UNICODE);
        exit;
    }

    echo json_encode(['post' => $post], JSON_UNESCAPED_UNICODE);
    exit;
}

// 2. Paginated post listing
$page     = max(1, (int)($_GET['page'] ?? 1));
$limit    = max(1, min(50, (int)($_GET['limit'] ?? 9)));
$offset   = ($page - 1) * $limit;
$category = trim($_GET['category'] ?? '');
$search   = trim($_GET['q'] ?? '');

$where = ["(status = 'published' OR (status = 'scheduled' AND published_at <= {$now}))"];
$params = [];

if (!empty($category) && $category !== 'all') {
    $where[] = "category = ?";
    $params[] = $category;
}

if (!empty($search)) {
    $where[] = "(title_en LIKE ? OR title_ta LIKE ? OR excerpt_en LIKE ? OR excerpt_ta LIKE ?)";
    $like = '%' . $search . '%';
    $params[] = $like;
    $params[] = $like;
    $params[] = $like;
    $params[] = $like;
}

$whereSql = implode(' AND ', $where);

// Count total
$countRow = Database::fetchOne("SELECT COUNT(*) as total FROM blog_posts WHERE {$whereSql}", $params);
$total = (int)($countRow['total'] ?? 0);
$totalPages = ceil($total / $limit);

// Fetch items
$posts = Database::fetchAll(
    "SELECT id, slug, title_en, title_ta, excerpt_en, excerpt_ta, featured_image, 
            video_type, video_url, category, tags, author_en, author_ta, read_time_min, published_at 
     FROM blog_posts 
     WHERE {$whereSql} 
     ORDER BY published_at DESC 
     LIMIT {$limit} OFFSET {$offset}",
    $params
);

echo json_encode([
    'posts'       => $posts,
    'pagination'  => [
        'page'       => $page,
        'limit'      => $limit,
        'total'      => $total,
        'totalPages' => $totalPages,
        'hasMore'    => $page < $totalPages
    ]
], JSON_UNESCAPED_UNICODE);
