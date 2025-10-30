document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const cpf = this.cpf.value;
    const email = this.email.value;
    const senha = this.senha.value;
    const cep = this.cep.value;
  
    const usuario = { cpf, email, senha, cep };
    localStorage.setItem('usuario', JSON.stringify(usuario));
    alert('Login realizado com sucesso!');
    window.location.href = 'index.html';
  });
  
  let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
let totalCarrinho = carrinho.reduce((acc, item) => acc + item.preco, 0);
const totalSpan = document.getElementById('total');
if (totalSpan) totalSpan.textContent = totalCarrinho;

function adicionarCarrinho(nome, preco) {
  carrinho.push({ nome, preco });
  localStorage.setItem('carrinho', JSON.stringify(carrinho));
  alert(`${nome} adicionado ao carrinho!`);
  if (totalSpan) totalSpan.textContent = carrinho.reduce((acc, item) => acc + item.preco, 0);
}

function comprarItem(valor) {
  alert(`Compra realizada: R$ ${valor}`);
}

function limparCarrinho() {
  carrinho = [];
  localStorage.removeItem('carrinho');
  if (totalSpan) totalSpan.textContent = 0;
  alert('Carrinho limpo!');
}

// Carrinho.html
const lista = document.getElementById('listaCarrinho');
const totalCarrinhoSpan = document.getElementById('totalCarrinho');
if (lista && totalCarrinhoSpan) {
  lista.innerHTML = '';
  let total = 0;
  carrinho.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.nome} — R$ ${item.preco}`;
    lista.appendChild(li);
    total += item.preco;
  });
  totalCarrinhoSpan.textContent = total;
}
