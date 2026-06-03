const filmes = [
  ['Questão de Tempo', 'Romance • leve • perfeito com pizza'],
  ['Como Eu Era Antes de Você', 'Drama romântico • jantar aconchegante'],
  ['10 Coisas que Eu Odeio em Você', 'Comédia romântica • hambúrguer e batata'],
  ['Para Todos os Garotos que Já Amei', 'Fofo • doce • chocolate combina'],
  ['A Proposta', 'Comédia romântica • noite leve'],
  ['Um Lugar Silencioso', 'Suspense • pipoca e cobertor'],
  ['La La Land', 'Musical • vinho e massas'],
  ['Simplesmente Acontece', 'Romance • clima de nostalgia']
];
const btn = document.getElementById('sortear');
const result = document.getElementById('filmeResultado');
if (btn && result) {
  btn.addEventListener('click', () => {
    const filme = filmes[Math.floor(Math.random() * filmes.length)];
    result.innerHTML = `<strong>${filme[0]}</strong><span>${filme[1]}</span>`;
    result.animate([
      { transform: 'scale(.96)', opacity: .65 },
      { transform: 'scale(1)', opacity: 1 }
    ], { duration: 220, easing: 'ease-out' });
  });
}
