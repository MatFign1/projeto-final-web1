// Pega todos os botões dentro de .fileiras (retorna uma NodeList)
const botoes = document.querySelectorAll('.fileiras button');

// Conectar o clique do botão com a função de Selecionar
botoes.forEach((botao) => {
  botao.addEventListener('click', () => {
    SelecionarAssento(botao);
  })
})

// Verificar assentos para selecionar
function SelecionarAssento(botao){
    // Se estiver disponível, troca para selecionado
    if (botao.classList.contains('disponivel')) {
      botao.classList.replace('disponivel', 'selecionado');
    } else {
      // Se já estava selecionado, volta para disponível
      botao.classList.replace('selecionado', 'disponivel');
    }
}