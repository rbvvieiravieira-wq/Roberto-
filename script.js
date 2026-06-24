let totalJogos = 0;
const sugestoes = [
  ['Brasil', 'Adversário'],
  ['Jogo 2', 'Adversário'],
  ['Jogo 3', 'Adversário']
];

function adicionarJogo(timeA = '', timeB = '') {
  totalJogos++;
  const box = document.createElement('div');
  box.className = 'jogo';
  box.innerHTML = `
    <label>Jogo ${totalJogos}</label>
    <div class="times">
      <input id="timeA${totalJogos}" value="${timeA}" placeholder="Time A" />
      <input id="golA${totalJogos}" type="number" min="0" placeholder="0" />
      <input id="golB${totalJogos}" type="number" min="0" placeholder="0" />
      <input id="timeB${totalJogos}" value="${timeB}" placeholder="Time B" />
    </div>
  `;
  document.getElementById('jogos').appendChild(box);
}

function gerarResumo() {
  const nome = document.getElementById('nome').value || 'Participante';
  const valor = document.getElementById('valor').value || 'Não informado';
  let texto = `🇧🇷 BOLÃO DO PESSOAL DI IGREJA\n\n`;
  texto += `Nome: ${nome}\n`;
  texto += `Valor da aposta: ${valor}\n\n`;
  texto += `Palpites:\n`;

  for (let i = 1; i <= totalJogos; i++) {
    const a = document.getElementById(`timeA${i}`).value || 'Time A';
    const b = document.getElementById(`timeB${i}`).value || 'Time B';
    const ga = document.getElementById(`golA${i}`).value || '0';
    const gb = document.getElementById(`golB${i}`).value || '0';
    texto += `${i}) ${a} ${ga} x ${gb} ${b}\n`;
  }

  texto += `\nRegra: premiação somente para quem acertar o placar exato.`;
  document.getElementById('resumo').value = texto;
  return texto;
}

function compartilharWhatsApp() {
  const texto = gerarResumo();
  const url = `https://wa.me/?text=${encodeURIComponent(texto)}`;
  window.open(url, '_blank');
}

sugestoes.forEach(j => adicionarJogo(j[0], j[1]));
