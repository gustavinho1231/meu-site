<?php

include 'conexao.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $id = $_POST['id'];

    $imagem = $_POST['imagem'];

    $nome = $_POST['nome'];

    $descricao = $_POST['descricao'];

    $preco = $_POST['preco'];

    $sql = "UPDATE usuarios 
    SET imagem=?, nome=?, descricao=?, preco=? 
    WHERE id=?";

    $stmt = $conn->prepare($sql);

    $stmt->bind_param(
        "sssdi",
        $imagem,
        $nome,
        $descricao,
        $preco,
        $id
    );

    if ($stmt->execute()) {

        header("Location: ../index.html");

    } else {

        echo "Erro: " . $stmt->error;
    }

    $stmt->close();
}

$conn->close();

?>