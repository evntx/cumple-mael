document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. CONFIGURACIÓN DEL EVENTO DE MAEL
  // ==========================================
  // Fecha objetivo: Viernes 15 de enero de 2027 a las 4:00 PM (16:00:00)
  const EVENT_DATE = new Date('2027-01-15T16:00:00').getTime();
  const WHATSAPP_PHONE = '523222062944';

  // ==========================================
  // 2. CUENTA REGRESIVA EN TIEMPO REAL
  // ==========================================
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');
  const countdownContainer = document.getElementById('countdown-container');
  const countdownMessage = document.getElementById('countdown-message');

  function padZero(num) {
    return String(num).padStart(2, '0');
  }

  function updateCountdown() {
    const now = Date.now();
    const distance = EVENT_DATE - now;

    if (distance <= 0) {
      countdownContainer.innerHTML = `
        <div class="col-span-4 rounded-2xl bg-gradient-to-r from-orange-600 to-amber-500 p-4 text-white shadow">
          <p class="font-display text-2xl font-bold">¡HOY ES LA GRAN FIESTA DE MAEL! 🦖🎉</p>
        </div>
      `;
      countdownMessage.textContent = '¡Te esperamos en Salón Maguie desde las 4:00 PM!';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = padZero(days);
    hoursEl.textContent = padZero(hours);
    minutesEl.textContent = padZero(minutes);
    secondsEl.textContent = padZero(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ==========================================
  // 3. CONTROL DE MÚSICA DE FONDO (bg_song.mp3)
  // ==========================================
  const audio = document.getElementById('bg-audio');
  const audioToggle = document.getElementById('audio-toggle');
  const audioIcon = document.getElementById('audio-icon');
  const audioLabel = document.getElementById('audio-label');
  let isPlaying = false;

  function setAudioUI(playing) {
    isPlaying = playing;
    audioIcon.textContent = playing ? '🔊' : '🔇';
    audioLabel.textContent = playing ? 'Pausar' : 'Música';
  }

  audioToggle.addEventListener('click', () => {
    if (!isPlaying) {
      audio.play()
        .then(() => setAudioUI(true))
        .catch(() => setAudioUI(false));
    } else {
      audio.pause();
      setAudioUI(false);
    }
  });

  // ==========================================
  // 4. CONFIRMACIÓN POR WHATSAPP (RSVP)
  // ==========================================
  const guestInput = document.getElementById('guest-name');
  const whatsappBtn = document.getElementById('whatsapp-btn');

  whatsappBtn.addEventListener('click', () => {
    const guestName = guestInput.value.trim();
    const intro = guestName
      ? `¡Hola! Soy *${guestName}* 🐾🦖.`
      : `¡Hola! 🐾🦖`;

    const message = `${intro} Confirmo con mucha emoción mi asistencia al cumpleaños #4 de *Mael* (PAW Patrol: La Dino Película) el viernes 15 de enero de 2027 en *Salón Maguie*. ¡Ahí nos vemos!`;
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  });
});
