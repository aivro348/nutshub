import os
import shutil
import zipfile

root = os.path.dirname(os.path.abspath(__file__))
deploy_dir = os.path.join(root, "deploy_pkg")

# Clean existing deploy_pkg
if os.path.exists(deploy_dir):
    shutil.rmtree(deploy_dir)

os.makedirs(deploy_dir, exist_ok=True)

# Copy schema.sql to backend/api/ and backend/database/
os.makedirs(os.path.join(root, "backend", "api"), exist_ok=True)
os.makedirs(os.path.join(root, "backend", "database"), exist_ok=True)
shutil.copy2(os.path.join(root, "frontend", "src", "lib", "schema.sql"), os.path.join(root, "backend", "api", "schema.sql"))
shutil.copy2(os.path.join(root, "frontend", "src", "lib", "schema.sql"), os.path.join(root, "backend", "database", "schema.sql"))

# 1. Copy Next.js static output (out/) directly to root of deploy_pkg
out_dir = os.path.join(root, "frontend", "out")
for item in os.listdir(out_dir):
    src_path = os.path.join(out_dir, item)
    dst_path = os.path.join(deploy_dir, item)
    if os.path.isdir(src_path):
        shutil.copytree(src_path, dst_path)
    else:
        shutil.copy2(src_path, dst_path)

# Ensure HTML files like admin.html are also copied into route folders e.g. admin/index.html
for item in os.listdir(deploy_dir):
    if item.endswith(".html") and item not in ["index.html", "404.html", "_not-found.html"]:
        route_name = item[:-5] # e.g. "admin"
        route_dir = os.path.join(deploy_dir, route_name)
        os.makedirs(route_dir, exist_ok=True)
        shutil.copy2(os.path.join(deploy_dir, item), os.path.join(route_dir, "index.html"))

# 2. Copy backend folder (excluding node_modules and media)
backend_dst = os.path.join(deploy_dir, "backend")
shutil.copytree(
    os.path.join(root, "backend"), 
    backend_dst, 
    ignore=shutil.ignore_patterns("node_modules", ".env", "public", "*.png", "*.jpg", "*.jpeg", "*.webp")
)

# 3. Create root /api/ directory containing all PHP backend endpoints
root_api = os.path.join(deploy_dir, "api")
os.makedirs(root_api, exist_ok=True)
for fname in os.listdir(os.path.join(root, "backend", "api")):
    src_file = os.path.join(root, "backend", "api", fname)
    if os.path.isfile(src_file):
        shutil.copy2(src_file, root_api)

# Create uploads directory in deploy package
os.makedirs(os.path.join(deploy_dir, "uploads"), exist_ok=True)
os.makedirs(os.path.join(deploy_dir, "backend", "uploads"), exist_ok=True)

# 4. Create root index.php router
index_php = """<?php
// NutsHub Luxury Dry Fruits - Root Router & Page Loader
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

if (strpos($uri, '/api/') === 0) {
    $scriptName = basename($uri);
    $apiFile = __DIR__ . '/backend/api/' . $scriptName;
    if (!file_exists($apiFile)) {
        $apiFile = __DIR__ . '/api/' . $scriptName;
    }
    if (file_exists($apiFile)) {
        require $apiFile;
        exit;
    }
}

$page = trim($uri, '/');
$candidates = [];

if (empty($page) || $page === 'index.php') {
    $candidates[] = __DIR__ . '/index.html';
} else {
    $candidates[] = __DIR__ . '/' . $page . '.html';
    $candidates[] = __DIR__ . '/' . $page . '/index.html';
    $candidates[] = __DIR__ . '/' . $page;
    $candidates[] = __DIR__ . '/index.html';
}

$target = null;
foreach ($candidates as $cand) {
    if (file_exists($cand) && !is_dir($cand)) {
        $target = $cand;
        break;
    }
}

if (!$target) {
    $target = __DIR__ . '/index.html';
}

$mime = 'text/html';
if (str_ends_with($target, '.css')) $mime = 'text/css';
else if (str_ends_with($target, '.js')) $mime = 'application/javascript';
else if (str_ends_with($target, '.svg')) $mime = 'image/svg+xml';
else if (str_ends_with($target, '.png')) $mime = 'image/png';
else if (str_ends_with($target, '.jpg') || str_ends_with($target, '.jpeg')) $mime = 'image/jpeg';
else if (str_ends_with($target, '.json')) $mime = 'application/json';

header('Content-Type: ' . $mime);
readfile($target);
exit;
?>"""

with open(os.path.join(deploy_dir, "index.php"), "w") as f:
    f.write(index_php)

# 5. Create root .htaccess
htaccess = """<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # Disable Directory Browsing safely
  Options -Indexes

  # Pass Authorization header to PHP
  RewriteCond %{HTTP:Authorization} .
  RewriteRule .* - [E=HTTP_AUTHORIZATION:%{HTTP:Authorization}]

  # Route API requests to index.php without 307 redirects
  RewriteCond %{REQUEST_URI} ^/api/ [NC]
  RewriteRule ^ index.php [L,QSA]

  # If an actual file exists (CSS, JS, images, uploads), serve directly
  RewriteCond %{REQUEST_FILENAME} -f
  RewriteRule ^ - [L]

  # Fallback all HTML page routes to index.php
  RewriteRule ^ index.php [L]
</IfModule>
"""

with open(os.path.join(deploy_dir, ".htaccess"), "w") as f:
    f.write(htaccess)

# Create zip file nutshub_release.zip
zip_path = os.path.join(root, "nutshub_release.zip")
if os.path.exists(zip_path):
    os.remove(zip_path)

with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as zipf:
    for root_folder, dirs, files in os.walk(deploy_dir):
        for file in files:
            full_path = os.path.join(root_folder, file)
            rel_path = os.path.relpath(full_path, deploy_dir)
            zipf.write(full_path, rel_path)

print("ZIP package created successfully! Size:", os.path.getsize(zip_path))
