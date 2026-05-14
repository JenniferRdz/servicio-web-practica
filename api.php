<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Configuración de la base de datos
$host = 'localhost';
$db   = 'nexus_db';
$user = 'root';
$pass = ''; // Por defecto en XAMPP es vacío
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (\PDOException $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Error de conexión: " . $e->getMessage()]);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        try {
            $stmt = $pdo->query("SELECT * FROM servicios ORDER BY created_at DESC");
            $data = $stmt->fetchAll();
            
            echo json_encode([
                "status" => "success",
                "message" => "Datos recuperados correctamente",
                "data" => $data
            ]);
        } catch (Exception $e) {
            echo json_encode(["status" => "error", "message" => $e->getMessage()]);
        }
        break;

    case 'POST':
        $input = json_decode(file_get_contents('php://input'), true);
        
        if (isset($input['name'], $input['price'])) {
            try {
                $sql = "INSERT INTO servicios (name, description, price, status) VALUES (?, ?, ?, ?)";
                $stmt = $pdo->prepare($sql);
                $status = 'New';
                $stmt->execute([
                    $input['name'], 
                    $input['description'] ?? '', 
                    $input['price'], 
                    $status
                ]);

                echo json_encode([
                    "status" => "success",
                    "message" => "Recurso guardado en la base de datos",
                    "received_data" => [
                        "name" => $input['name'],
                        "description" => $input['description'],
                        "price" => $input['price'],
                        "status" => $status
                    ]
                ]);
            } catch (Exception $e) {
                echo json_encode(["status" => "error", "message" => $e->getMessage()]);
            }
        } else {
            http_response_code(400);
            echo json_encode(["status" => "error", "message" => "Datos incompletos"]);
        }
        break;

    default:
        echo json_encode(["status" => "error", "message" => "Método no soportado"]);
        break;
}
?>

