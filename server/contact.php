<?php
/**
 * ZY IMMO form handler (optional). For hosting with PHP and mail() (most cPanel hosts).
 * 1. Fill in the settings below.
 * 2. In src/config.js set formEndpoint: '/api/contact.php' and rebuild. The build copies this file to dist/api/.
 * Never commit real secrets to a public repository.
 */

$TO_EMAIL         = 'info@zyimmo.com';          // where enquiries are delivered
$FROM_EMAIL       = 'info@zyimmo.com';         // an address on YOUR domain (needed for deliverability, SPF/DKIM)
$ALLOWED_ORIGINS  = ['https://zyimmo.com', 'https://www.zyimmo.com'];
$TURNSTILE_SECRET = '';                          // Cloudflare Turnstile secret key, if used
$RATE_LIMIT       = 5;                           // max submissions per IP per hour

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond($code, $data) { http_response_code($code); echo json_encode($data); exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(405, ['ok' => false, 'error' => 'method']);

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin && !in_array($origin, $ALLOWED_ORIGINS, true)) respond(403, ['ok' => false, 'error' => 'origin']);

$raw = file_get_contents('php://input', false, null, 0, 20000);
$in = json_decode($raw, true);
if (!is_array($in)) respond(400, ['ok' => false, 'error' => 'payload']);

// Honeypot and timing
if (!empty($in['website'])) respond(200, ['ok' => true]); // silently drop bots
if (isset($in['elapsed_ms']) && (int)$in['elapsed_ms'] < 3000) respond(429, ['ok' => false, 'error' => 'too_fast']);

// Rate limit per IP (simple file-based)
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rlFile = sys_get_temp_dir() . '/zy_rl_' . md5($ip);
$hits = array_filter(json_decode(@file_get_contents($rlFile) ?: '[]', true) ?: [], fn($t) => $t > time() - 3600);
if (count($hits) >= $RATE_LIMIT) respond(429, ['ok' => false, 'error' => 'rate']);
$hits[] = time(); @file_put_contents($rlFile, json_encode(array_values($hits)));

// Optional Turnstile verification
if ($TURNSTILE_SECRET !== '') {
  $token = $in['cf-turnstile-response'] ?? '';
  $ctx = stream_context_create(['http' => ['method' => 'POST', 'header' => 'Content-Type: application/x-www-form-urlencoded',
    'content' => http_build_query(['secret' => $TURNSTILE_SECRET, 'response' => $token, 'remoteip' => $ip]), 'timeout' => 8]]);
  $v = json_decode(@file_get_contents('https://challenges.cloudflare.com/turnstile/v0/siteverify', false, $ctx), true);
  if (empty($v['success'])) respond(400, ['ok' => false, 'error' => 'captcha']);
}

// Validation
$clean = fn($s, $max = 300) => trim(mb_substr(preg_replace('/[\r\n]+/', ' ', strip_tags((string)$s)), 0, $max));
$name  = $clean($in['name'] ?? '');
$email = filter_var(trim($in['email'] ?? ''), FILTER_VALIDATE_EMAIL);
if ($name === '' || !$email || ($in['consent'] ?? '') !== 'yes') respond(422, ['ok' => false, 'error' => 'validation']);

$fields = [
  'form' => 'Form', 'lang' => 'Site language', 'name' => 'Full name', 'email' => 'Email', 'phone' => 'Phone / WhatsApp',
  'country' => 'Country of residence', 'citizenship' => 'Citizenship', 'residence' => 'Current residence',
  'preferred_language' => 'Preferred language', 'service' => 'Service', 'assistance' => 'Type of assistance',
  'family_members' => 'Family members', 'contact_method' => 'Preferred contact', 'page' => 'Page',
];
$body = '';
foreach ($fields as $k => $label) if (!empty($in[$k])) $body .= str_pad($label . ':', 24) . $clean($in[$k]) . "\n";
$msg = trim(mb_substr(strip_tags((string)($in['message'] ?? '')), 0, 3000));
if ($msg !== '') $body .= "\nMessage:\n" . $msg . "\n";
$body .= "\nConsent to Privacy Policy: yes\nReceived: " . gmdate('Y-m-d H:i') . " UTC\n";

$subject = '=?UTF-8?B?' . base64_encode('ZY IMMO website: ' . $clean($in['form'] ?? 'enquiry') . ' from ' . $name) . '?=';
$headers = [
  'From: ZY IMMO Website <' . $FROM_EMAIL . '>',
  'Reply-To: ' . $email,
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
  'Content-Transfer-Encoding: 8bit',
];
$ok = @mail($TO_EMAIL, $subject, $body, implode("\r\n", $headers), '-f' . $FROM_EMAIL);
if (!$ok) respond(500, ['ok' => false, 'error' => 'mail']);
respond(200, ['ok' => true]);
