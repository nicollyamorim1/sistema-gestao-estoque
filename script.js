// 1. Seleção de elementos
const form = document.getElementById('form-produto');
const tabela = document.getElementById('corpo-tabela');

// Tenta carregar os dados salvos; se não houver nada, começa com lista vazia
let estoque = JSON.parse(localStorage.getItem('estoque')) || [];

// Chama a função uma vez ao carregar a página para mostrar o que já estava salvo
atualizarTabela();

// 2. Função para adicionar o produto
form.addEventListener('submit', function(evento) {
    evento.preventDefault(); // Impede a página de recarregar

    // Pegando os valores dos inputs
    const nome = document.getElementById('nome').value;
    const custo = parseFloat(document.getElementById('custo').value);
    const venda = parseFloat(document.getElementById('venda').value);
    const quantidade = parseInt(document.getElementById('quantidade').value);
    const fornecedor = document.getElementById('fornecedor').value;

    // Lógica: Calcular Lucro
    const lucro = venda - custo;

    // Criar objeto do produto
    const novoProduto = { nome, custo, venda, quantidade, fornecedor, lucro };

    // Adicionar à nossa lista
    estoque.push(novoProduto);

    // Chamar função para atualizar a tabela na tela
    atualizarTabela();

    // Limpar o formulário para o próximo produto
    form.reset();
});

// 3. Função para renderizar a tabela
function atualizarTabela() {
    tabela.innerHTML = ""; // Limpa a tabela antes de redesenhar

    estoque.forEach((produto, index) => {
        const linha = document.createElement('tr');

        linha.innerHTML = `
            <td>${produto.nome}</td>
            <td>R$ ${produto.custo.toFixed(2)}</td>
            <td>R$ ${produto.venda.toFixed(2)}</td>
            <td style="color: ${produto.lucro >= 0 ? 'green' : 'red'}">
                R$ ${produto.lucro.toFixed(2)}
            </td>
            <td>${produto.quantidade}</td>
            <td>${produto.fornecedor}</td>
            <td>
                <button onclick="removerProduto(${index})">Excluir</button>
            </td>
        `;

        tabela.appendChild(linha);
    });
}

// 4. Função para remover produto
function removerProduto(index) {
    estoque.splice(index, 1); // Remove do array
    atualizarTabela(); // Atualiza a tela
    localStorage.setItem('estoque', JSON.stringify(estoque));
}
localStorage.setItem('estoque', JSON.stringify(estoque));
const campoBusca = document.getElementById('busca');

campoBusca.addEventListener('input', function() {
    const termo = campoBusca.value.toLowerCase(); // Pega o que foi digitado em minúsculo
    const linhas = tabela.getElementsByTagName('tr'); // Pega todas as linhas da tabela

    for (let i = 0; i < linhas.length; i++) {
        const textoLinha = linhas[i].innerText.toLowerCase();
        
        // Se o termo de busca estiver dentro do texto da linha, mostra a linha. 
        // Se não, esconde.
        if (textoLinha.includes(termo)) {
            linhas[i].style.display = "";
        } else {
            linhas[i].style.display = "none";
        }
    }
});