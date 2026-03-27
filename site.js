const comets = document.querySelectorAll('.comet');

function launchComet(comet) {
  // 1. Define uma altura aleatória entre 0% e 100% do site
  const randomTop = Math.floor(Math.random() * 100);
  
  // 2. Define uma velocidade aleatória (entre 5s e 12s para ser sutil)
  const randomDuration = Math.random() * (12 - 5) + 5;
  
  // 3. Define um atraso aleatório para não saírem todos juntos (0s a 5s)
  const randomDelay = Math.random() * 5;

  // Aplica os valores ao cometa
  comet.style.top = randomTop + "%";
  comet.style.right = "-100px";
  comet.style.animationDuration = randomDuration + "s";
  comet.style.animationDelay = randomDelay + "s";
  
  // Reinicia a animação
  comet.classList.remove('animate-comet');
  void comet.offsetWidth; // Truque para "resetar" o elemento no navegador
  comet.classList.add('animate-comet');
}

// Inicia cada cometa e configura para repetir quando a animação acabar
comets.forEach(comet => {
  launchComet(comet);
  
  comet.addEventListener('animationend', () => {
    launchComet(comet);
  });
});