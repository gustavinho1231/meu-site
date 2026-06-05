let dadosOriginais = [];

carregarDados();

async function carregarDados() {
  const resposta = await fetch("back/listar.php");
  const data = await resposta.json();
  dadosOriginais = Array.isArray(data) ? data : data.dados || [];
  montarCards(dadosOriginais);
}

function montarCards(listaDeDados) {
  const container = document.getElementById("containerCards");
  container.innerHTML = "";

  if (!listaDeDados || listaDeDados.length === 0) {
    container.innerHTML = "<p class='nenhum-produto'>Nenhum produto encontrado.</p>";
    return;
  }

  listaDeDados.forEach((item, indice) => {
    const card = document.createElement("div");
    card.className = indice % 2 === 0 ? "card-produto roxo" : "card-produto azul1";

    const produtoVisual = document.createElement("div");
    produtoVisual.className = "produto-visual";

    const circuloGradiente = document.createElement("div");
    circuloGradiente.className = "circulo-gradiente";

    const imagemPlaceholder = document.createElement("div");
    imagemPlaceholder.className = "imagem-placeholder";

    const imagem = document.createElement("img");
    imagem.src = item.imagem && item.imagem.length > 3 ? item.imagem : 'https://placehold.co/300x300?text=Sem+Imagem';
    imagem.className = "imagem-card";
    
    imagemPlaceholder.appendChild(imagem);
    produtoVisual.appendChild(circuloGradiente);
    produtoVisual.appendChild(imagemPlaceholder);

    const produtoInfo = document.createElement("div");
    produtoInfo.className = "produto-info";

    const categoria = document.createElement("small");
    categoria.textContent = "PREMIUM PRODUCT";

    const titulo = document.createElement("h2");
    titulo.textContent = item.nome;

    const descricao = document.createElement("p");
    descricao.textContent = item.descricao;

    const divTags = document.createElement("div");
    divTags.className = "tags";
    
    const tagPreco = document.createElement("span");
    const valorFormatado = parseFloat(item.preco);
    tagPreco.innerHTML = `<strong>R$ ${isNaN(valorFormatado) ? "0,00" : valorFormatado.toFixed(2).replace('.', ',')}</strong>`;
    tagPreco.style.borderColor = "#10b981";
    tagPreco.style.color = "#10b981";

    const tagDisponibilidade = document.createElement("span");
    tagDisponibilidade.textContent = "Em Estoque";

    divTags.appendChild(tagPreco);
    divTags.appendChild(tagDisponibilidade);


    const divBotoes = document.createElement("div");
    divBotoes.className = "btn-acoes";
    divBotoes.style.padding = "0";  

    const btnAtualizar = document.createElement("button");
    btnAtualizar.className = "btn-atualizar";
    btnAtualizar.textContent = "Atualizar";
    btnAtualizar.style.borderRadius = "50px";
    btnAtualizar.onclick = function () {
      const url = `front/atualizar.html?id=${item.id}&nome=${encodeURIComponent(item.nome)}&descricao=${encodeURIComponent(item.descricao)}&preco=${encodeURIComponent(item.preco)}&imagem=${encodeURIComponent(item.imagem)}`;
      window.location.href = url;
    };

    const btnInverter = document.createElement("button");
    btnInverter.className = "btn-atualizar"; 
    btnInverter.textContent = "Inverter Lado";
    btnInverter.style.borderRadius = "50px";
    btnInverter.onclick = function () {
    
      card.classList.toggle("lado-invertido");
    };

    const btnDeletar = document.createElement("button");
    btnDeletar.className = "btn-deletar";
    btnDeletar.textContent = "Deletar";
    btnDeletar.style.borderRadius = "50px";
    btnDeletar.onclick = async function () {
      if (confirm(`Deseja deletar o produto "${item.nome}"?`)) {
        await fetch(`back/deletar.php?id=${item.id}`);
        carregarDados();
      }
    };

    divBotoes.appendChild(btnAtualizar);
    divBotoes.appendChild(btnInverter);
    divBotoes.appendChild(btnDeletar);

    produtoInfo.appendChild(categoria);
    produtoInfo.appendChild(titulo);
    produtoInfo.appendChild(descricao);
    produtoInfo.appendChild(divTags);
    produtoInfo.appendChild(divBotoes);

    card.appendChild(produtoVisual);
    card.appendChild(produtoInfo);

    container.appendChild(card);
  });
}

const campoFiltro = document.getElementById("campoFiltro");
if (campoFiltro) {
  campoFiltro.addEventListener("input", function (event) {
    const termoBuscado = event.target.value.toLowerCase();
    const dadosFiltrados = dadosOriginais.filter((item) => {
      return item.nome.toLowerCase().includes(termoBuscado);
    });
    montarCards(dadosFiltrados);
  });
}