<?php


include "conexao.php";

if($_SERVER["REQUEST_METHOD"] == "POST"){
    $imagem = $_POST['imagem'];
    $nome = $_POST['nome'];
    $descricao = $_POST['descricao'];
    $preco = $_POST['preco'];

    $sql = "INSERT INTO usuarios(imagem, nome, descricao, preco) VALUES (?, ?, ?, ?)";
    $stmt = $conn -> prepare($sql);
    $stmt->bind_param("sssd", $imagem, $nome, $descricao, $preco);
    if($stmt->execute()){
        header("Location: ../index.html");
    }else{
        echo"Erro " . $stmt->error;
    }   
    $stmt->close();

    $conn->close();
}