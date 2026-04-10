<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

header('Content-Type: application/json; charset=utf-8');

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;
// Подключаем PHPMailer (проверяем наличие файлов)
require 'PHPMailer-master/src/PHPMailer.php';
require 'PHPMailer-master/src/Exception.php';
require 'PHPMailer-master/src/SMTP.php';

$files = [
    'PHPMailer-master/src/PHPMailer.php',
    'PHPMailer-master/src/Exception.php',
    'PHPMailer-master/src/SMTP.php'
];
foreach ($files as $file) {
    if (!file_exists($file)) {
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => 'Файл не найден: ' . $file]);
        exit;
    }
}


// 1. Получаем данные формы
$date_in = htmlspecialchars($_POST['hidden-date--in'] ?? '');
$date_out = htmlspecialchars($_POST['hidden-date--out'] ?? '');
$room = (int)($_POST['room'] ?? 0);

// 2. Валидация
$errors = [];
if (empty($date_in)) $errors[] = 'Дата заезда не указана';
if (empty($date_out)) $errors[] = 'Дата отъезда не указана';
if ($room < 1) $errors[] = 'Количество комнат неверно';

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'errors' => $errors]);
    exit;
}

// 3. Настройка PHPMailer
$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->CharSet = 'UTF-8';
    $mail->Host = 'smtp.gmail.com';
    $mail->SMTPAuth = true;
    $mail->Username = 'kirillyurkov694@gmail.com';
    $mail->Password = 'enmtixkymuniwhzd'; // App Password!
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mail->Port = 465;

    // Отправитель — должен быть валидным email
    $mail->setFrom('no-reply@yoursite.com', 'Система бронирования'); // ИЗМЕНИТЕ НА ВАШ EMAIL!


    // Получатель
    $mail->addAddress('kirillyurkov694@gmail.com'); // Куда отправляем

    $mail->Subject = 'Подтверждение бронирования';
    $mail->isHTML(true);

    // Тело письма (без {$name}, т.к. его нет в POST)
    $mail->Body = <<<EOD
        <h2>Бронирование подтверждено!</h2>
        <ul>
            <li><strong>Дата заезда:</strong> {$date_in}</li>
            <li><strong>Дата отъезда:</strong> {$date_in}</li>
            <li><strong>Комнат:</strong> {$room}</li>
        </ul>
    EOD;

    $mail->AltBody = "Дата заезда: {$date_in}\nДата отъезда: {$date_out}\nКомнат: {$room}";

    // Отправка
    $mail->send();
    echo json_encode(['success' => true]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Ошибка отправки: ' . $mail->ErrorInfo,
        'debug' => $e->getMessage()
    ]);
} catch (Throwable $t) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Критическая ошибка: ' . $t->getMessage()
    ]);
}
?>
