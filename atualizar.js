const parametrosDaUrl = new URLSearchParams(window.location.search);

document.getElementById("idAtualizar").value =
parametrosDaUrl.get("id");

document.getElementById("imagemAtualizar").value =
parametrosDaUrl.get("imagem");

document.getElementById("nomeAtualizar").value =
parametrosDaUrl.get("nome");

document.getElementById("descricaoAtualizar").value =
parametrosDaUrl.get("descricao");

document.getElementById("precoAtualizar").value =
parametrosDaUrl.get("preco");


