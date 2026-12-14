<?php
/**
 * Quote form handler — sends form submissions to the business inbox.
 * Runs on Hostinger (PHP), so there are no third-party submission limits.
 */
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

// Accept JSON or standard form-encoded bodies.
$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) {
    $input = $_POST;
}

// Honeypot — bots fill the hidden "website" field; pretend success without sending.
if (!empty($input['website'])) {
    echo json_encode(['ok' => true]);
    exit;
}

$name    = trim(isset($input['name']) ? $input['name'] : '');
$phone   = trim(isset($input['phone']) ? $input['phone'] : '');
$email   = trim(isset($input['email']) ? $input['email'] : '');
$service = trim(isset($input['service']) ? $input['service'] : '');
$from    = trim(isset($input['from']) ? $input['from'] : '');
$to      = trim(isset($input['to']) ? $input['to'] : '');
$date    = trim(isset($input['date']) ? $input['date'] : '');
$details = trim(isset($input['details']) ? $input['details'] : '');

if ($name === '' || $phone === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Name and phone are required.']);
    exit;
}

$recipient = 'manandvanoxfordshire@gmail.com';
$subject   = 'New quote request — ' . ($service !== '' ? $service : 'General enquiry');

$message  = "Name: $name\n";
$message .= "Phone: $phone\n";
$message .= "Email: " . ($email !== '' ? $email : '-') . "\n";
$message .= "Service: " . ($service !== '' ? $service : '-') . "\n";
$message .= "Moving from: " . ($from !== '' ? $from : '-') . "\n";
$message .= "Moving to: " . ($to !== '' ? $to : '-') . "\n";
$message .= "Preferred date: " . ($date !== '' ? $date : 'Flexible') . "\n";
$message .= "\nDetails:\n" . ($details !== '' ? $details : '-') . "\n";

// From a domain address (so SPF passes); reply goes to the visitor's email.
$headers  = "From: Man and Van Oxfordshire <website@manandvanoxfordshire.co.uk>\r\n";
$headers .= "Reply-To: " . ($email !== '' ? $email : $recipient) . "\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

$sent = @mail($recipient, $subject, $message, $headers);

if ($sent) {
    echo json_encode(['ok' => true]);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Unable to send email.']);
}
