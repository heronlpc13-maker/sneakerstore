// Adicionar produto ao carrinho
document.addEventListener("DOMContentLoaded", () => {
  const botoes = document.querySelectorAll(".add-carrinho");

  botoes.forEach(botao => {
    botao.addEventListener("click", () => {
      const nome = botao.getAttribute("data-nome");
      const preco = parseFloat(botao.getAttribute("data-preco"));

      let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
      carrinho.push({ nome, preco });
      localStorage.setItem("carrinho", JSON.stringify(carrinho));

      alert(`${nome} foi adicionado ao carrinho!`);
    });
  });

  // Exibir carrinho na página carrinho.html
  const listaCarrinho = document.getElementById("lista-carrinho");
  const total = document.getElementById("total");

  if (listaCarrinho) {
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    let soma = 0;

    carrinho.forEach(item => {
      const div = document.createElement("div");
      div.textContent = `${item.nome} - R$ ${item.preco.toFixed(2)}`;
      listaCarrinho.appendChild(div);
      soma += item.preco;
    });

    total.textContent = `Total: R$ ${soma.toFixed(2)}`;
  }
});
