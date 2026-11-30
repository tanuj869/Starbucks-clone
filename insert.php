<?php 
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$data = json_decode(file_get_contents("php://input"));

if (!empty($data->username) && !empty($data->email)) {
    echo json_encode(["message" => "User registered successfully"]);
} else {
    echo json_encode(["error" => "Invalid input"]);
}
?>
