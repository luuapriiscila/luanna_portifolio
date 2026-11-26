/* =========================================
   1. NAVEGAÇÃO ENTRE TELAS (SPA)
========================================= */
function mudarTela(nomeTela) {
  document.querySelectorAll('.screen').forEach(sec => sec.classList.remove('active'));
  
  const alvo = document.getElementById(`tela-${nomeTela}`);
  if (alvo) alvo.classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.target === nomeTela);
  });

  if (nomeTela === 'sobre') {
    iniciarTextoSobreMim();
  }
}

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => mudarTela(btn.dataset.target));
});

/* =========================================
   2. TEXTO DINÂMICO NOS PORTAIS DA TELA INICIAL
========================================= */
function destacarPortal(texto) {
  const sub = document.getElementById('home-dynamic-sub');
  if (!sub) return;
  sub.textContent = texto;
  sub.style.color = '#ffd470';
}

function resetarPortal() {
  const sub = document.getElementById('home-dynamic-sub');
  if (!sub) return;
  sub.textContent = '✨ Escolha um portal abaixo para explorar meu mundo...';
  sub.style.color = '#e6f1ff';
}

/* =========================================
   3. DIGITAÇÃO AUTOMÁTICA NA TELA SOBRE EU
========================================= */
let sobreTimer = null;

function iniciarTextoSobreMim() {
  const container = document.getElementById('sobre-typewriter');
  if (!container) return;

  clearInterval(sobreTimer);
  container.textContent = '';

  const textoCompleto = 
`Oi! Eu sou a Luanna! ✨

Sou estudante de Análise e Desenvolvimento de Sistemas na UDF, apaixonada por tecnologia, ilustração e por aprender coisas novas. ♡

Gosto de transformar ideias em código, criar mundos através da arte e explorar o universo da programação, da cibersegurança e da criatividade. ♡

Aqui você vai encontrar um pouco da minha jornada: meus estudos, projetos, hobbies e tudo o que me move! ⭐`;

  let i = 0;
  sobreTimer = setInterval(() => {
    container.textContent += textoCompleto.charAt(i);
    i++;
    if (i >= textoCompleto.length) {
      clearInterval(sobreTimer);
    }
  }, 24);
}

/* =========================================
   4. CHECKLIST INTERATIVA ("MINHA JORNADA")
========================================= */
function atualizarProgresso() {
  const checkboxes = document.querySelectorAll('#jornada-list input[type="checkbox"]');
  const total = checkboxes.length;
  const marcados = Array.from(checkboxes).filter(cb => cb.checked).length;
  const porcentagem = (marcados / total) * 100;

  document.getElementById('jornada-fill').style.width = `${porcentagem}%`;
  document.getElementById('jornada-text').textContent = `${marcados} / ${total}`;

  if (marcados === total) {
    mostrarToast("🏆 Conquista Desbloqueada: Jornada 100% Completa!");
  }
}

/* =========================================
   5. MAPA DE ESTUDOS (ILHAS & DESAFIOS)
========================================= */
function previewIlha(titulo, estrelas, descricao) {
  document.getElementById('study-detail-title').textContent = titulo;
  document.getElementById('study-detail-stars').textContent = `⭐ ${estrelas}`;
  document.getElementById('study-detail-desc').textContent = descricao;
}

function selecionarIlha(titulo, estrelas, descricao) {
  previewIlha(titulo, estrelas, descricao);
  mostrarToast(`📖 Trilha selecionada: ${titulo}`);
}

const desafiosEstudo = [
  "Estudar estruturas de repetição em C++! ➔",
  "Criar uma API REST simples com FastAPI em Python! ➔",
  "Praticar consultas JOIN e modelagem no MySQL! ➔",
  "Explorar boas práticas de segurança em aplicações Web! ➔"
];
let desafioIndex = 0;

function alternarDesafio() {
  desafioIndex = (desafioIndex + 1) % desafiosEstudo.length;
  document.getElementById('study-quest-text').textContent = desafiosEstudo[desafioIndex];
}

/* =========================================
   6. CARROSSEL RPG (HOBBIES E TRABALHO)
========================================= */
function renderizarCarrosselRPG(config) {
  const { lista, activeIndex, stageId, dotsId, tituloId, subtituloId, skillsId, descId, onSelectFunc } = config;
  const stage = document.getElementById(stageId);
  const dotsContainer = document.getElementById(dotsId);
  if (!stage || !dotsContainer) return;

  const total = lista.length;
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const slots = [
    { idx: prevIndex, pos: 'side' },
    { idx: activeIndex, pos: 'center' },
    { idx: nextIndex, pos: 'side' }
  ];

  stage.innerHTML = slots.map(slot => {
    const item = lista[slot.idx];
    const isCenter = slot.pos === 'center';
    const scaleFix = item.scaleFix || 1;

    return `
      <div class="rpg-char-slot ${slot.pos}" onclick="${onSelectFunc}(${slot.idx})">
        ${isCenter ? '<div class="rpg-crown">👑</div>' : ''}
        <div class="rpg-sprite-box">
          ${isCenter ? `
            <div class="rpg-sparkles">
              <span>✦</span><span>✨</span><span>✦</span><span>✨</span><span>✦</span>
            </div>` : ''}
          <img src="${item.sprite}" alt="${item.titulo}" style="transform: scale(${scaleFix}); transform-origin: bottom center;" />
        </div>
      </div>
    `;
  }).join('');

  dotsContainer.innerHTML = lista.map((_, i) => `
    <span class="rpg-dot ${i === activeIndex ? 'active' : ''}" onclick="${onSelectFunc}(${i})"></span>
  `).join('');

  const atual = lista[activeIndex];
  document.getElementById(tituloId).textContent = `⭐ ${atual.titulo} 👑`;
  document.getElementById(subtituloId).textContent = atual.subtitulo;
  document.getElementById(descId).textContent = atual.desc;
  document.getElementById(skillsId).innerHTML = atual.skills.map(s => `<li>${s}</li>`).join('');
}

const hobbiesLista = [
  {
    sprite: "assets/hobby-guitarra.png",
    scaleFix: 1.0,
    titulo: "Guitarrista & Música",
    subtitulo: "Acordes, trilhas sonoras e criatividade em cada nota. ♡",
    skills: ["🎶 Guitarra Elétrica", "🎧 Indie & Lo-Fi", "✨ Criatividade +100"],
    desc: "Tocar guitarra e ouvir trilhas sonoras cinematográficas ajuda a recarregar as energias e estimular o foco. ♡"
  },
  {
    sprite: "assets/hobby-croche.png",
    scaleFix: 0.96,
    titulo: "Crochê & Amigurumis",
    subtitulo: "Paciência, detalhes feitos à mão e aconchego fora das telas. ♡",
    skills: ["🪡 Amigurumis Kawaii", "💜 Artesanato Criativo", "🌙 Relaxamento +100"],
    desc: "Transformar fios em pequenas criaturas e peças únicas, equilibrando o mundo digital com o trabalho manual. ♡"
  },
  {
    sprite: "assets/hobby-confeitaria.png",
    scaleFix: 1.02,
    titulo: "Confeitaria Criativa",
    subtitulo: "Receitas doces, carinho em cada detalhe e muita imaginação. ♡",
    skills: ["🍰 Bolos & Cupcakes", "✨ Organização & Arte", "💡 Inspiração CONFI"],
    desc: "A paixão pela confeitaria artesanal que até inspirou o desenvolvimento do assistente digital CONFI! ♡"
  }
];

let hobbyAtual = 0;

function atualizarTelaHobbies() {
  renderizarCarrosselRPG({
    lista: hobbiesLista,
    activeIndex: hobbyAtual,
    stageId: "hobby-stage",
    dotsId: "hobby-dots",
    tituloId: "hobby-titulo",
    subtituloId: "hobby-subtitulo",
    skillsId: "hobby-skills",
    descId: "hobby-desc",
    onSelectFunc: "irParaHobby"
  });
}

function mudarHobby(dir) {
  hobbyAtual = (hobbyAtual + dir + hobbiesLista.length) % hobbiesLista.length;
  atualizarTelaHobbies();
}

function irParaHobby(idx) {
  hobbyAtual = idx;
  atualizarTelaHobbies();
}

function selecionarHobby() {
  mostrarToast(`💖 Hobby selecionado: ${hobbiesLista[hobbyAtual].titulo}!`);
}

const trabalhoLista = [
  {
    sprite: "assets/skin-garconete.png",
    scaleFix: 1.05,
    titulo: "Garçonete Freelancer",
    subtitulo: "Agilidade, hospitalidade e excelência no atendimento. ♡",
    skills: ["☕ Café & Hospitalidade", "⚡ Agilidade & Foco", "🤝 Empatia +100"],
    desc: "Experiência prática em eventos e hotelaria, equilibrando ritmo intenso com atendimento acolhedor e atenção aos detalhes. ♡"
  },
  {
    sprite: "assets/skin-dev.png",
    scaleFix: 1.0,
    titulo: "Dev Full Stack",
    subtitulo: "Transformar ideias em código limpo, seguro e acessível. ♡",
    skills: ["🐍 Python, C++ & SQL", "🌐 HTML5, CSS3 & JS", "🛡️ Cibersegurança +100"],
    desc: "Estudante de ADS na UDF e criadora dos projetos GuiaLegal TEA, Projeto NORTE (Sebrae) e CONFI. ♡"
  },
  {
    sprite: "assets/skin-ilustradora.png",
    scaleFix: 1.0,
    titulo: "Ilustradora & Designer",
    subtitulo: "Dar vida a personagens, interfaces e identidades visuais. ♡",
    skills: ["🎨 Ilustração & Pixel Art", "✨ UI/UX & Wireframes", "💜 Criatividade +100"],
    desc: "Uma artista curiosa que encontra beleza nos detalhes e cria experiências visuais acolhedoras e sem sobrecarga. ♡"
  }
];

let trabalhoAtual = 1;

function atualizarTelaTrabalho() {
  renderizarCarrosselRPG({
    lista: trabalhoLista,
    activeIndex: trabalhoAtual,
    stageId: "trabalho-stage",
    dotsId: "trabalho-dots",
    tituloId: "trabalho-titulo",
    subtituloId: "trabalho-subtitulo",
    skillsId: "trabalho-skills",
    descId: "trabalho-desc",
    onSelectFunc: "irParaTrabalho"
  });
}

function mudarTrabalho(dir) {
  trabalhoAtual = (trabalhoAtual + dir + trabalhoLista.length) % trabalhoLista.length;
  atualizarTelaTrabalho();
}

function irParaTrabalho(idx) {
  trabalhoAtual = idx;
  atualizarTelaTrabalho();
}

function selecionarTrabalho() {
  mostrarToast(`⭐ Versão ativada: ${trabalhoLista[trabalhoAtual].titulo}!`);
}

/* =========================================
   7. PLAYER DE ÁUDIO, CONTATO & UTILITÁRIOS
========================================= */
const tracks = ["505 - Arctic Monkeys", "Midnight Pixel - Lo-Fi", "Starlight Code - 8-Bit"];
let trackIndex = 0;

function toggleAudio() {
  const audio = document.getElementById('bg-audio');
  const btn = document.getElementById('play-pause-btn');
  if (audio.paused) {
    audio.play().catch(() => mostrarToast("🎵 Adicione um arquivo 'musica.mp3' na pasta assets!"));
    btn.textContent = "⏸";
  } else {
    audio.pause();
    btn.textContent = "▶";
  }
}

function nextTrack() {
  trackIndex = (trackIndex + 1) % tracks.length;
  document.getElementById('track-name').textContent = tracks[trackIndex];
}

function prevTrack() {
  trackIndex = (trackIndex - 1 + tracks.length) % tracks.length;
  document.getElementById('track-name').textContent = tracks[trackIndex];
}

function mostrarToast(mensagem) {
  const toast = document.getElementById('pixel-toast');
  toast.textContent = mensagem;
  toast.classList.remove('hidden');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.add('hidden'), 3200);
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
}

function enviarMensagem(event) {
  event.preventDefault();
  const nome = document.getElementById('contato-nome').value;
  mostrarToast(`🦉 Coruja enviada com sucesso! Obrigada, ${nome}!`);
  event.target.reset();
  setTimeout(() => mudarTela('home'), 1600);
}

document.addEventListener('DOMContentLoaded', () => {
  atualizarTelaHobbies();
  atualizarTelaTrabalho();
});