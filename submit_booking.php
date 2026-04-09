<?php
header('Content-Type: application/json; charset=utf-8');

// Basic server-side handler for booking form.
// It will try to use MySQL if db_config.php is configured, otherwise append to data/bookings.json

require_once __DIR__ . '/db_config.php';

$input = $_POST;
$name = trim($input['name'] ?? '');
$email = trim($input['email'] ?? '');
$datetime = trim($input['datetime'] ?? '');
$people = intval($input['people'] ?? 0);
$notes = trim($input['notes'] ?? '');

$errors = [];
if(strlen($name) < 2) $errors[] = 'Nama harus diisi.';
if(!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Email tidak valid.';
if(!$datetime) $errors[] = 'Tanggal & waktu wajib diisi.';
if($people < 1) $errors[] = 'Jumlah orang harus minimal 1.';

if(count($errors) > 0) {
  echo json_encode(['success' => false, 'errors' => $errors]);
  exit;
}

// Try to insert into DB if DB_NAME is set
$useDb = defined('DB_NAME') && DB_NAME !== '';
if($useDb) {
  $mysqli = @new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
  if($mysqli->connect_errno) {
    // fallback to file
    $useDb = false;
  } else {
    $stmt = $mysqli->prepare("INSERT INTO `".DB_TABLE."` (name,email,datetime,people,notes) VALUES (?,?,?,?,?)");
    if($stmt) {
      $stmt->bind_param('sssds', $name, $email, $datetime, $people, $notes);
      $ok = $stmt->execute();
      if($ok) {
        echo json_encode(['success'=>true,'message'=>'Reservasi tersimpan (DB).']);
        $stmt->close();
        $mysqli->close();
        exit;
      } else {
        // fallback
        $useDb = false;
      }
    } else {
      $useDb = false;
    }
  }
}

// Fallback: append to data/bookings.json
$file = __DIR__ . '/data/bookings.json';
$entry = [
  'name' => $name,
  'email' => $email,
  'datetime' => $datetime,
  'people' => $people,
  'notes' => $notes,
  'created_at' => date('Y-m-d H:i:s')
];

if(!is_dir(dirname($file))) {
  @mkdir(dirname($file), 0755, true);
}

$existing = [];
if(file_exists($file)) {
  $raw = file_get_contents($file);
  $existing = json_decode($raw, true) ?: [];
}
$existing[] = $entry;
$ok = file_put_contents($file, json_encode($existing, JSON_PRETTY_PRINT|JSON_UNESCAPED_UNICODE));
if($ok !== false) {
  echo json_encode(['success'=>true,'message'=>'Reservasi tersimpan (file).']);
  exit;
}

// final fallback
http_response_code(500);
echo json_encode(['success'=>false,'errors'=>['Gagal menyimpan reservasi.']]);
