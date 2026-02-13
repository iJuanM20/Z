//© Zero - Código libre no comercial

// Cargar el SVG y animar los corazones
fetch('Img/treelove.svg')
  .then(res => res.text())
  .then(svgText => {
    const container = document.getElementById('tree-container');
    container.innerHTML = svgText;
    const svg = container.querySelector('svg');
    if (!svg) return;

    // Animación de "dibujo" para todos los paths
    const allPaths = Array.from(svg.querySelectorAll('path'));
    allPaths.forEach(path => {
      path.style.stroke = '#e60026';
      path.style.strokeWidth = '2.5';
      path.style.fillOpacity = '0';
      const length = path.getTotalLength();
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;
      path.style.transition = 'none';
    });

    // Forzar reflow y luego animar
    setTimeout(() => {
      allPaths.forEach((path, i) => {
        path.style.transition = `stroke-dashoffset 1.2s cubic-bezier(.77,0,.18,1) ${i * 0.08}s, fill-opacity 0.5s ${0.9 + i * 0.08}s`;
        path.style.strokeDashoffset = 0;
        setTimeout(() => {
          path.style.fillOpacity = '1';
          path.style.stroke = '';
          path.style.strokeWidth = '';
        }, 1200 + i * 80);
      });

      // Después de la animación de dibujo, mueve y agranda el SVG
      const totalDuration = 1200 + (allPaths.length - 1) * 80 + 500;
      setTimeout(() => {
        svg.classList.add('move-and-scale');
        // Mostrar texto con efecto typing
        setTimeout(() => {
          showDedicationText();
          // Mostrar pétalos flotando
          startFloatingObjects();
          // Agregar corazones flotantes
          startFloatingHearts();
          // Corazones cayendo del árbol
          startTreeHearts();
          // Mostrar cuenta regresiva
          showCountdown();
        }, 1200);
      }, totalDuration);
    }, 50);

    // Selecciona los corazones (formas rojas)
    const heartPaths = allPaths.filter(el => {
      const style = el.getAttribute('style') || '';
      return style.includes('#FC6F58') || style.includes('#C1321F');
    });
    heartPaths.forEach(path => {
      path.classList.add('animated-heart');
    });
  });

// Efecto máquina de escribir para el texto de dedicatoria
function getURLParam(name) {
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}

function showDedicationText() {
  let text = getURLParam('text');
  if (!text) {
    text = `Para Mi Reina Hermosa👑:\n\nEs nuestro primer 14 de febrero pero hay un detalle, la distancia. Y aunque la distancia nos impida estar físicamente juntos, hay algo que jamás impedirá que estés aquí en mi corazón.\n\nDesde el primer momento supe que eras tú. Tu sonrisa, tu voz, tu forma de ser… todo en ti me hace sentir en casa.\nGracias por acompañarme en cada paso, por entenderme incluso en silencio, y por llenar mis días de amor.\n\nTe amo más de lo que las palabras pueden expresar.`;
  } else {
    text = decodeURIComponent(text).replace(/\\n/g, '\n');
  }
  const container = document.getElementById('dedication-text');
  container.classList.add('typing');
  let i = 0;
  function type() {
    if (i <= text.length) {
      container.textContent = text.slice(0, i);
      i++;
      setTimeout(type, text[i - 2] === '\n' ? 350 : 45);
    } else {
      // Al terminar el typing, mostrar la firma animada
      setTimeout(showSignature, 600);
    }
  }
  type();
}

// Firma manuscrita animada
function showSignature() {
  const dedication = document.getElementById('dedication-text');
  let signature = dedication.querySelector('#signature');
  if (!signature) {
    signature = document.createElement('div');
    signature.id = 'signature';
    signature.className = 'signature';
    dedication.appendChild(signature);
  }
  let firma = getURLParam('firma');
  signature.textContent = firma ? decodeURIComponent(firma) : "Con amor, Juan";
  signature.classList.add('visible');
}

// Controlador de pétalos flotantes
function startFloatingObjects() {
  const container = document.getElementById('floating-objects');
  let count = 0;
  function spawn() {
    let el = document.createElement('div');
    el.className = 'floating-petal';
    el.style.left = `${Math.random() * 90 + 2}%`;
    el.style.top = `${100 + Math.random() * 10}%`;
    el.style.opacity = 0.7 + Math.random() * 0.3;
    container.appendChild(el);

    const duration = 6000 + Math.random() * 4000;
    const drift = (Math.random() - 0.5) * 60;
    setTimeout(() => {
      el.style.transition = `transform ${duration}ms linear, opacity 1.2s`;
      el.style.transform = `translate(${drift}px, -110vh) scale(${0.8 + Math.random() * 0.6}) rotate(${Math.random() * 360}deg)`;
      el.style.opacity = 0.2;
    }, 30);

    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, duration + 2000);

    if (count++ < 40) setTimeout(spawn, 300 + Math.random() * 400);
    else setTimeout(spawn, 1000 + Math.random() * 1000);
  }
  spawn();
}

// Corazones flotantes adicionales
function startFloatingHearts() {
  const container = document.getElementById('floating-objects');
  let count = 0;
  
  function spawnHeart() {
    let heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = '♥';
    heart.style.left = `${Math.random() * 90 + 5}%`;
    heart.style.top = `${100 + Math.random() * 10}%`;
    heart.style.fontSize = `${1.5 + Math.random() * 2}rem`;
    
    // Colores variados de San Valentín
    const colors = ['#ff69b4', '#e60026', '#ff1744', '#ffb3b3', '#ff85a1'];
    heart.style.color = colors[Math.floor(Math.random() * colors.length)];
    
    container.appendChild(heart);

    const duration = 8000 + Math.random() * 6000;
    const drift = (Math.random() - 0.5) * 100;
    
    setTimeout(() => {
      heart.style.transition = `transform ${duration}ms ease-out, opacity 2s`;
      heart.style.transform = `translate(${drift}px, -120vh) rotate(${Math.random() * 720 - 360}deg) scale(${0.5 + Math.random() * 0.8})`;
      heart.style.opacity = 0;
    }, 50);

    setTimeout(() => {
      if (heart.parentNode) heart.parentNode.removeChild(heart);
    }, duration + 2000);

    if (count++ < 25) setTimeout(spawnHeart, 600 + Math.random() * 800);
    else setTimeout(spawnHeart, 1500 + Math.random() * 1500);
  }
  
  spawnHeart();
}

// Corazones cayendo desde el árbol
function startTreeHearts() {
  const treeContainer = document.getElementById('tree-container');
  const container = document.getElementById('floating-objects');
  let count = 0;
  
  function spawnTreeHeart() {
    if (!treeContainer) return;
    
    // Obtener la posición del árbol
    const treeRect = treeContainer.getBoundingClientRect();
    const treeCenterX = treeRect.left + treeRect.width / 2;
    const treeTopY = treeRect.top + treeRect.height * 0.2; // Parte superior del árbol
    
    let heart = document.createElement('div');
    heart.className = 'tree-heart';
    heart.textContent = '♥';
    
    // Posición inicial desde diferentes partes del árbol
    const spreadX = (Math.random() - 0.5) * treeRect.width * 0.6;
    heart.style.left = treeCenterX + spreadX + 'px';
    heart.style.top = treeTopY + (Math.random() * treeRect.height * 0.3) + 'px';
    heart.style.fontSize = `${2.5 + Math.random() * 2}rem`;
    
    // Colores del árbol (rojos y naranjas como en el SVG)
    const colors = ['#FC6F58', '#C1321F', '#e60026', '#ff4444', '#d62828'];
    heart.style.color = colors[Math.floor(Math.random() * colors.length)];
    heart.style.position = 'fixed';
    heart.style.zIndex = '15';
    heart.style.pointerEvents = 'none';
    heart.style.opacity = '0.9';
    
    container.appendChild(heart);

    const duration = 3000 + Math.random() * 2000;
    const drift = (Math.random() - 0.5) * 150; // Movimiento horizontal
    const rotation = Math.random() * 360;
    
    setTimeout(() => {
      heart.style.transition = `transform ${duration}ms ease-in, opacity 1s`;
      heart.style.transform = `translate(${drift}px, ${window.innerHeight - treeTopY + 100}px) rotate(${rotation}deg) scale(${0.4 + Math.random() * 0.4})`;
      heart.style.opacity = '0';
    }, 50);

    setTimeout(() => {
      if (heart.parentNode) heart.parentNode.removeChild(heart);
    }, duration + 1000);

    // Generar corazones continuamente
    if (count++ < 50) setTimeout(spawnTreeHeart, 200 + Math.random() * 400);
    else setTimeout(spawnTreeHeart, 800 + Math.random() * 1200);
  }
  
  spawnTreeHeart();
}

// Cuenta regresiva desde el 13 de junio de 2025
function showCountdown() {
  const container = document.getElementById('countdown');
  let startParam = getURLParam('start');
  let startDate = startParam ? new Date(startParam + 'T00:00:00') : new Date('2025-06-13T00:00:00');

  function update() {
    const now = new Date();
    let diff = now - startDate;
    let days = Math.floor(diff / (1000 * 60 * 60 * 24));
    let hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    let minutes = Math.floor((diff / (1000 * 60)) % 60);
    let seconds = Math.floor((diff / 1000) % 60);

    container.innerHTML =
      `Mi Amor Por Ti Comenzó Hace: <b>${days}d ${hours}h ${minutes}m ${seconds}s</b>`;
    container.classList.add('visible');
  }
  update();
  setInterval(update, 1000);
}

// Música de fondo - se inicia automáticamente
function playBackgroundMusic() {
  const audio = document.getElementById('bg-music');
  if (!audio) return;

  let musicaParam = getURLParam('musica');
  if (musicaParam) {
    musicaParam = decodeURIComponent(musicaParam).replace(/[^\w\d .\-]/g, '');
    audio.src = 'Music/' + musicaParam;
  }

  let youtubeParam = getURLParam('youtube');
  if (youtubeParam) {
    let helpMsg = document.getElementById('yt-help-msg');
    if (!helpMsg) {
      helpMsg = document.createElement('div');
      helpMsg.id = 'yt-help-msg';
      helpMsg.style.position = 'fixed';
      helpMsg.style.right = '18px';
      helpMsg.style.bottom = '180px';
      helpMsg.style.background = 'rgba(255,255,255,0.95)';
      helpMsg.style.color = '#e60026';
      helpMsg.style.padding = '10px 16px';
      helpMsg.style.borderRadius = '12px';
      helpMsg.style.boxShadow = '0 2px 8px #e6002633';
      helpMsg.style.fontSize = '1.05em';
      helpMsg.style.zIndex = 100;
      helpMsg.innerHTML = 'Para usar música de YouTube, descarga el audio (por ejemplo, usando y2mate, 4K Video Downloader, etc.), colócalo en la carpeta <b>Music</b> y usa la URL así:<br><br><code>?musica=nombre.mp3</code>';
      document.body.appendChild(helpMsg);
      setTimeout(() => { if(helpMsg) helpMsg.remove(); }, 15000);
    }
  }

  let btn = document.getElementById('music-btn');
  if (!btn) {
    btn = document.createElement('button');
    btn.id = 'music-btn';
    btn.textContent = '🔊 Música';
    btn.style.position = 'fixed';
    btn.style.bottom = '18px';
    btn.style.right = '18px';
    btn.style.zIndex = 99;
    btn.style.background = 'rgba(255,255,255,0.85)';
    btn.style.border = 'none';
    btn.style.borderRadius = '24px';
    btn.style.padding = '10px 18px';
    btn.style.fontSize = '1.1em';
    btn.style.cursor = 'pointer';
    document.body.appendChild(btn);
  }
  
  audio.volume = 0.7;
  audio.loop = true;
  
  // Intentar reproducir automáticamente con promesa
  const playPromise = audio.play();
  
  if (playPromise !== undefined) {
    playPromise.then(() => {
      btn.textContent = '🔊 Música';
      btn.style.animation = '';
    }).catch(() => {
      // Si falla el autoplay, el botón permite activarlo manualmente
      btn.textContent = '▶️ Click para música';
      btn.style.animation = 'pulse 1.5s ease-in-out infinite';
      btn.style.background = 'linear-gradient(135deg, #ff1744 0%, #e60026 100%)';
      btn.style.color = 'white';
    });
  }
  
  btn.onclick = () => {
    if (audio.paused) {
      audio.play();
      btn.textContent = '🔊 Música';
      btn.style.animation = '';
      btn.style.background = 'rgba(255,255,255,0.85)';
      btn.style.color = 'inherit';
    } else {
      audio.pause();
      btn.textContent = '🔈 Música';
    }
  };
}

// Iniciar música apenas carga el DOM
window.addEventListener('DOMContentLoaded', () => {
  playBackgroundMusic();
});

// Intentar iniciar música en cualquier interacción del usuario
const eventos = ['click', 'touchstart', 'keydown', 'scroll'];
eventos.forEach(evento => {
  document.addEventListener(evento, function autoplayOnInteraction() {
    const audio = document.getElementById('bg-music');
    if (audio && audio.paused) {
      audio.play().then(() => {
        const btn = document.getElementById('music-btn');
        if (btn) {
          btn.textContent = '🔊 Música';
          btn.style.animation = '';
          btn.style.background = 'rgba(255,255,255,0.85)';
          btn.style.color = 'inherit';
        }
      }).catch(() => {});
    }
    // Remover todos los listeners después del primer intento exitoso
    eventos.forEach(e => {
      document.removeEventListener(e, autoplayOnInteraction);
    });
  }, { once: true });
});