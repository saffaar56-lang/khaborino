<?php
// پروکسی RSS برای هاست ایرانی (cPanel/PHP) — فقط دامنه‌های مجاز
header('Access-Control-Allow-Origin: *');
header('Cache-Control: public, max-age=120');
$url = $_GET['url'] ?? '';
$allowed = ['irna.ir','isna.ir','mehrnews.com','farsnews.ir','tasnimnews.com','khabaronline.ir','varzesh3.com'];
$host = parse_url($url, PHP_URL_HOST) ?: '';
$ok = false;
foreach ($allowed as $d) { if ($host === $d || substr($host, -strlen($d)-1) === '.'.$d) { $ok = true; break; } }
if (!$ok || !preg_match('#^https?://#', $url)) { http_response_code(403); exit('forbidden'); }
$ctx = stream_context_create(['http'=>['header'=>"User-Agent: Mozilla/5.0 Khabarino/1.0\r\nAccept: application/rss+xml, application/xml, text/xml\r\n",'timeout'=>20,'follow_location'=>1]]);
$data = @file_get_contents($url, false, $ctx);
if ($data === false) { http_response_code(502); exit('fetch failed'); }
header('Content-Type: application/xml; charset=utf-8');
echo $data;
