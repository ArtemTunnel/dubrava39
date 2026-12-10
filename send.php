<?php
// Rate limiting
$ip       = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/form_rate_' . md5($ip) . '.json';
$now      = time();
$attempts = [];
if (file_exists($rateFile)) {
    $attempts = json_decode(file_get_contents($rateFile), true) ?? [];
}
$attempts = array_filter($attempts, fn($t) => ($now - $t) < 600);
if (count($attempts) >= 3) { http_response_code(429); echo 'ratelimit'; exit; }
$attempts[] = $now;
file_put_contents($rateFile, json_encode(array_values($attempts)));

// Honeypot
if (!empty($_POST['website'])) { http_response_code(400); echo 'bot'; exit; }

// Данные формы
$name    = htmlspecialchars(trim($_POST['name']    ?? ''));
$phone   = htmlspecialchars(trim($_POST['phone']   ?? ''));
$email   = htmlspecialchars(trim($_POST['email']   ?? ''));
$message = htmlspecialchars(trim($_POST['message'] ?? ''));

if (empty($name) || empty($phone) || empty($message)) {
    http_response_code(400); echo 'error'; exit;
}

// Отправка на Make.com
$payload = json_encode([
    'name'    => $name,
    'phone'   => $phone,
    'email'   => $email,
    'message' => $message,
]);

$ch = curl_init(getenv('MAKE_WEBHOOK_URL') ?: 'https://hook.eu1.make.com/YOUR_WEBHOOK_ID');
curl_setopt_array($ch, [
    CURLOPT_POST           => true,
    CURLOPT_POSTFIELDS     => $payload,
    CURLOPT_HTTPHEADER     => ['Content-Type: application/json'],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT        => 10,
    CURLOPT_SSL_VERIFYPEER => false,
]);
$result = curl_exec($ch);
$error  = curl_error($ch);
curl_close($ch);

echo (!$error && $result !== false) ? 'ok' : 'error';