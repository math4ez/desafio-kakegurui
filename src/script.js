// Variáveis do jogo
let playerScore = 0;
let computerScore = 0;
let roundHistory = [];
let cards = [];
let mousePosition = { x: 0, y: 0 };
let windForce = 0;

// Elementos do DOM
const resultElement = document.getElementById('resultado');
const playerScoreElement = document.getElementById('player-score');
const computerScoreElement = document.getElementById('computer-score');
const cardsContainer = document.getElementById('cards-container');

// Opções do jogo
const options = [
  { value: 'pedra', emoji: '✊', name: 'PEDRA' },
  { value: 'papel', emoji: '✋', name: 'PAPEL' },
  { value: 'tesoura', emoji: '✌️', name: 'TESOURA' }
];

// ==================== VALIDAÇÃO DE IDADE ==================== //
function checkAge() {
  if (localStorage.getItem('ageVerified')) {
    initGame();
    return;
  }

  const ageModal = document.createElement('div');
  ageModal.id = 'age-verification';
  ageModal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(26, 26, 46, 0.98);
    z-index: 10000;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: white;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    backdrop-filter: blur(5px);
  `;

  ageModal.innerHTML = `
    <img src="https://i.postimg.cc/GpCxYmvc/title.png" alt="Logo" style="max-width: 200px; margin-bottom: 30px;">
    <h2 style="color: var(--accent); margin-bottom: 20px; font-size: 2rem;">VERIFICAÇÃO DE IDADE</h2>
    <p style="margin-bottom: 30px; text-align: center; max-width: 80%; line-height: 1.6;">
      Este jogo contém temas de cassino e é destinado exclusivamente a maiores de 18 anos.
    </p>
    <div style="display: flex; gap: 20px; margin-bottom: 20px;">
      <button id="age-confirm" style="
        padding: 12px 40px;
        background: linear-gradient(to right, var(--primary), var(--secondary));
        border: none;
        border-radius: 8px;
        color: white;
        cursor: pointer;
        font-weight: bold;
        font-size: 1.1rem;
        transition: transform 0.3s;
      ">SIM, SOU MAIOR DE 18</button>
    </div>
    <button id="age-deny" style="
      padding: 10px 30px;
      background: transparent;
      border: 1px solid var(--accent);
      border-radius: 5px;
      color: var(--accent);
      cursor: pointer;
    ">NÃO TENHO 18 ANOS</button>
  `;

  document.body.appendChild(ageModal);

  document.getElementById('age-confirm').addEventListener('click', () => {
    localStorage.setItem('ageVerified', 'true');
    document.body.removeChild(ageModal);
    initGame();
  });

  document.getElementById('age-deny').addEventListener('click', () => {
    ageModal.innerHTML = `
      <h2 style="color: var(--accent); margin-bottom: 20px;">ACESSO NEGADO</h2>
      <p style="margin-bottom: 30px; text-align: center; max-width: 80%;">
        Você precisa ter 18 anos ou mais para acessar este conteúdo.
      </p>
      <p style="color: var(--light);">Redirecionando para segurança...</p>
    `;
    setTimeout(() => {
      window.location.href = 'https://www.google.com';
    }, 3000);
  });
}

// ==================== FUNÇÕES DO JOGO ==================== //

// Inicialização do jogo
function initGame() {
  initCards();
  document.getElementById('reset-btn').addEventListener('click', resetGame);
  updateScore();
  
  // Habilitar os botões de jogo
  document.querySelectorAll('.choice-btn').forEach(btn => {
    btn.disabled = false;
  });
}

// Sistema de cartas realistas
function initCards() {
  createFallingCards();
  setupMouseInteraction();
  setupWindEffect();
}

function createFallingCards() {
  const suits = [
    { symbol: '♥', name: 'hearts', color: 'red' },
    { symbol: '♦', name: 'diamonds', color: 'red' },
    { symbol: '♠', name: 'spades', color: 'black' },
    { symbol: '♣', name: 'clubs', color: 'black' }
  ];
  
  const values = [
    { symbol: 'A', name: 'ace' },
    { symbol: '2', name: '2' },
    { symbol: '3', name: '3' },
    { symbol: '4', name: '4' },
    { symbol: '5', name: '5' },
    { symbol: '6', name: '6' },
    { symbol: '7', name: '7' },
    { symbol: '8', name: '8' },
    { symbol: '9', name: '9' },
    { symbol: '10', name: '10' },
    { symbol: 'J', name: 'jack' },
    { symbol: 'Q', name: 'queen' },
    { symbol: 'K', name: 'king' }
  ];
  
  cardsContainer.innerHTML = '';
  cards = [];
  
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      const card = document.createElement('div');
      card.className = 'card';
      
      const randomSuit = suits[Math.floor(Math.random() * suits.length)];
      const randomValue = values[Math.floor(Math.random() * values.length)];
      
      card.classList.add(randomSuit.color);
      
      card.innerHTML = `
        <div class="card-corner card-top">
          <div class="card-value">${randomValue.symbol}</div>
          <div class="card-suit">${randomSuit.symbol}</div>
        </div>
        <div class="card-center">
          ${randomSuit.symbol}
        </div>
        <div class="card-corner card-bottom">
          <div class="card-value">${randomValue.symbol}</div>
          <div class="card-suit">${randomSuit.symbol}</div>
        </div>
      `;
      
      const startX = Math.random() * 100;
      const startY = -10 - Math.random() * 5;
      const duration = 15 + Math.random() * 20;
      const delay = Math.random() * 10;
      const rotateX = Math.random() * 60 - 30;
      const rotateY = Math.random() * 60 - 30;
      const rotateZ = Math.random() * 60 - 30;
      const rotateXEnd = Math.random() * 2;
      const rotateYEnd = Math.random() * 2;
      const rotateZEnd = Math.random() * 2;
      const driftX = Math.random() * 2 - 1;
      
      card.style.setProperty('--start-x', startX);
      card.style.setProperty('--start-y', startY);
      card.style.setProperty('--rotate-x', rotateX);
      card.style.setProperty('--rotate-y', rotateY);
      card.style.setProperty('--rotate-z', rotateZ);
      card.style.setProperty('--rotate-x-end', rotateXEnd);
      card.style.setProperty('--rotate-y-end', rotateYEnd);
      card.style.setProperty('--rotate-z-end', rotateZEnd);
      card.style.setProperty('--drift-x', driftX);
      card.style.animation = `falling ${duration}s linear ${delay}s infinite`;
      
      cardsContainer.appendChild(card);
      cards.push({
        element: card,
        x: startX,
        y: startY,
        rotation: { x: rotateX, y: rotateY, z: rotateZ },
        speed: duration,
        drift: driftX
      });
      
      card.addEventListener('click', () => {
        card.remove();
        createConfettiAtPosition(
          parseInt(card.style.left) + 40,
          parseInt(card.style.top) + 60
        );
      });
    }, i * 300);
  }
}

function setupMouseInteraction() {
  const interactionArea = document.getElementById('card-interaction-area');
  
  interactionArea.addEventListener('mousemove', (e) => {
    mousePosition = { x: e.clientX, y: e.clientY };
    updateCardPhysics();
  });
  
  interactionArea.addEventListener('touchmove', (e) => {
    mousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    updateCardPhysics();
    e.preventDefault();
  }, { passive: false });
}

function setupWindEffect() {
  setInterval(() => {
    windForce = Math.random() * 2 - 1;
    cards.forEach(card => {
      card.element.style.setProperty('--drift-x', card.drift + windForce);
    });
  }, 3000);
}

function updateCardPhysics() {
  cards.forEach(card => {
    const rect = card.element.getBoundingClientRect();
    const cardCenter = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    };
    
    const distance = Math.sqrt(
      Math.pow(mousePosition.x - cardCenter.x, 2) + 
      Math.pow(mousePosition.y - cardCenter.y, 2)
    );
    
    if (distance < 150) {
      const force = (150 - distance) / 150;
      const angle = Math.atan2(
        mousePosition.y - cardCenter.y,
        mousePosition.x - cardCenter.x
      );
      
      const pushX = Math.cos(angle) * force * 10;
      const pushY = Math.sin(angle) * force * 10;
      
      card.element.style.transform = `
        translate3d(
          calc(${card.x}vw + ${card.drift + windForce}px + ${pushX}px), 
          calc(${card.y}vh + ${pushY}px), 
          0)
        rotateX(${card.rotation.x}deg)
        rotateY(${card.rotation.y}deg)
        rotateZ(${card.rotation.z}deg)
      `;
    }
  });
}

function createConfettiAtPosition(x, y) {
  const colors = ['#ff4081', '#e91e63', '#ff80ab', '#ea80fc', '#69f0ae'];
  const confettiContainer = document.createElement('div');
  confettiContainer.style.position = 'fixed';
  confettiContainer.style.left = `${x}px`;
  confettiContainer.style.top = `${y}px`;
  confettiContainer.style.width = '1px';
  confettiContainer.style.height = '1px';
  confettiContainer.style.pointerEvents = 'none';
  confettiContainer.style.zIndex = '1000';
  
  document.body.appendChild(confettiContainer);
  
  for (let i = 0; i < 50; i++) {
    setTimeout(() => {
      const confetti = document.createElement('div');
      confetti.style.position = 'absolute';
      confetti.style.width = '8px';
      confetti.style.height = '8px';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.borderRadius = '50%';
      confetti.style.left = '0';
      confetti.style.top = '0';
      confetti.style.opacity = '0.8';
      
      const angle = Math.random() * Math.PI * 2;
      const velocity = 2 + Math.random() * 3;
      const lifetime = 1 + Math.random() * 2;
      
      confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
      confetti.style.animation = `
        confetti-fall ${lifetime}s linear forwards,
        confetti-rotate ${lifetime}s linear infinite
      `;
      
      confetti.style.setProperty('--end-x', Math.cos(angle) * velocity * 100);
      confetti.style.setProperty('--end-y', Math.sin(angle) * velocity * 100 + 100);
      confetti.style.setProperty('--end-rotate', (Math.random() * 360) + 720);
      
      confettiContainer.appendChild(confetti);
      
      setTimeout(() => {
        confetti.remove();
      }, lifetime * 1000);
    }, i * 30);
  }
  
  setTimeout(() => {
    confettiContainer.remove();
  }, 3000);
}

function jogar(playerChoice) {
  if (document.querySelectorAll('.choice-btn[disabled]').length > 0) return;
  
  resetAnimations();
  highlightChoiceButtons();
  const computerOption = getComputerChoice();
  const result = determineWinner(playerChoice, computerOption.value);
  updateHistory(playerChoice, computerOption.value, result.status);
  displayResult(playerChoice, computerOption, result);
  updateScore();
  
  if (result.status === 'win') {
    createConfetti();
  }
}

function highlightChoiceButtons() {
  const buttons = document.querySelectorAll('.choice-btn');
  buttons.forEach(btn => {
    btn.style.boxShadow = '0 0 25px rgba(255, 64, 129, 0.8)';
    setTimeout(() => {
      btn.style.boxShadow = '0 0 15px rgba(255, 64, 129, 0.6)';
    }, 500);
  });
}

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * options.length);
  return options[randomIndex];
}

function determineWinner(player, computer) {
  if (player === computer) {
    return { status: 'draw', message: 'EMPATE!' };
  }
  
  const winConditions = {
    pedra: 'tesoura',
    papel: 'pedra',
    tesoura: 'papel'
  };
  
  if (winConditions[player] === computer) {
    playerScore++;
    return { 
      status: 'win', 
      message: 'VITÓRIA DO USUÁRIO!',
      highlight: 'player'
    };
  } else {
    computerScore++;
    return { 
      status: 'lose', 
      message: 'VITÓRIA DA CPU!',
      highlight: 'cpu'
    };
  }
}

function displayResult(playerChoice, computerOption, result) {
  const playerOption = options.find(opt => opt.value === playerChoice);
  
  resultElement.innerHTML = `
    <div class="result-content">
      <div class="result-line">
        <span class="user-choice">USUÁRIO:</span>
        <span class="emoji">${playerOption.emoji}</span>
        <span>${playerOption.name}</span>
      </div>
      <div class="result-line">
        <span class="cpu-choice">CPU:</span>
        <span class="emoji">${computerOption.emoji}</span>
        <span>${computerOption.name}</span>
      </div>
      <div class="result-message">${result.message}</div>
    </div>
  `;
  
  const messageElement = resultElement.querySelector('.result-message');
  messageElement.classList.add('typewriter');
  
  setTimeout(() => {
    messageElement.classList.remove('typewriter');
  }, 2000);
}

function updateScore() {
  playerScoreElement.textContent = playerScore;
  playerScoreElement.setAttribute('data-value', playerScore);
  computerScoreElement.textContent = computerScore;
  computerScoreElement.setAttribute('data-value', computerScore);
  
  playerScoreElement.style.transform = 'scale(1.2)';
  playerScoreElement.style.textShadow = '0 0 20px rgba(255, 64, 129, 0.8)';
  computerScoreElement.style.transform = 'scale(1.2)';
  computerScoreElement.style.textShadow = '0 0 20px rgba(234, 128, 252, 0.8)';
  
  setTimeout(() => {
    playerScoreElement.style.transform = 'scale(1)';
    computerScoreElement.style.transform = 'scale(1)';
    
    setTimeout(() => {
      playerScoreElement.style.textShadow = '0 0 15px rgba(255, 64, 129, 0.4)';
      computerScoreElement.style.textShadow = '0 0 15px rgba(234, 128, 252, 0.4)';
    }, 1000);
  }, 300);
}

function createConfetti() {
  const confettiContainer = document.createElement('div');
  confettiContainer.style.position = 'fixed';
  confettiContainer.style.top = '0';
  confettiContainer.style.left = '0';
  confettiContainer.style.width = '100%';
  confettiContainer.style.height = '100%';
  confettiContainer.style.pointerEvents = 'none';
  confettiContainer.style.zIndex = '1000';
  
  document.body.appendChild(confettiContainer);
  
  const colors = ['#ff4081', '#e91e63', '#ff80ab', '#ea80fc', '#69f0ae'];
  
  for (let i = 0; i < 100; i++) {
    const confetti = document.createElement('div');
    confetti.style.position = 'absolute';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.borderRadius = '50%';
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.top = '-10px';
    confetti.style.opacity = '0.8';
    
    const animationDuration = 3 + Math.random() * 4;
    const rotation = Math.random() * 360;
    confetti.style.transform = `rotate(${rotation}deg)`;
    confetti.style.animation = `fall ${animationDuration}s linear forwards`;
    
    confettiContainer.appendChild(confetti);
    
    const keyframes = `
      @keyframes fall {
        to {
          transform: translateY(100vh) rotate(${rotation + 360}deg);
          opacity: 0;
        }
      }
    `;
    
    const style = document.createElement('style');
    style.innerHTML = keyframes;
    document.head.appendChild(style);
    
    setTimeout(() => {
      confetti.remove();
    }, animationDuration * 1000);
  }
  
  setTimeout(() => {
    confettiContainer.remove();
  }, 4000);
}

function updateHistory(player, computer, result) {
  roundHistory.push({
    player,
    computer,
    result
  });
  
  if (roundHistory.length > 10) {
    roundHistory.shift();
  }
}

function resetAnimations() {
  resultElement.classList.remove('typewriter');
  void resultElement.offsetWidth;
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  roundHistory = [];
  updateScore();
  resultElement.innerHTML = '<div class="result-content">Pronto para jogar!</div>';
  initCards();
}

// ==================== INICIALIZAÇÃO ==================== //
document.addEventListener('DOMContentLoaded', () => {
  // Desabilita os botões até a verificação
  document.querySelectorAll('.choice-btn').forEach(btn => {
    btn.disabled = true;
  });
  
  checkAge();
});