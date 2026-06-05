const formCadastro = document.getElementById("formCadastro");


formCadastro.addEventListener("submit", function(event){

    const campoImagem = document.getElementById("imagem");

    const campoArquivo = document.getElementById("arquivoImagem");

    const campoNome = document.getElementById("nome");

    const campoDescricao = document.getElementById("descricao");

    const campoPreco = document.getElementById("preco");


    const imagem = campoImagem.value.trim();

    const nome = campoNome.value.trim();

    const descricao = campoDescricao.value.trim();

    const preco = campoPreco.value.trim();


    const temArquivo = campoArquivo.files.length > 0;


    if(
        (imagem == "" && temArquivo == false) ||
        nome == "" ||
        descricao == "" ||
        preco == ""
    ){

        event.preventDefault();

        alert("Preencha todos os campos");
    }

});


function mostrarPreview(){

    const input = document.getElementById("imagem");

    const preview = document.getElementById("previewImagem");

    const icone = document.getElementById("iconeMais");


    if(input.value != ""){

        preview.src = input.value;

        preview.style.display = "block";

        icone.style.display = "none";
    }
}


function mostrarPreviewArquivo(){

    const arquivo = document.getElementById("arquivoImagem").files[0];

    const preview = document.getElementById("previewImagem");

    const icone = document.getElementById("iconeMais");


    if(arquivo){

        const reader = new FileReader();

        reader.onload = function(e){

            preview.src = e.target.result;

            preview.style.display = "block";

            icone.style.display = "none";
        }

        reader.readAsDataURL(arquivo);
    }
}


function ativarInputImagem(){

    document.getElementById("arquivoImagem").click();
}