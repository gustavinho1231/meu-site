<?php

include 'conexao.php';

header('Content-Type: application/json');

$sql = "SELECT * FROM usuarios";
$resultados = $conn->query($sql);
$dados = [];

if($resultados->num_rows > 0){
    while($linha = $resultados->fetch_assoc()){
        $dados[] = $linha;
    }
}



echo json_encode($dados);
$conn->close();
?>
