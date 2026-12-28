document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. CONFIGURACIÓN DEL EVENTO DE MAEL
  // ==========================================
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

  function padZero(num) {
    return String(num).padStart(2, '0');
  }

  function updateCountdown() {
    const now = Date.now();
    const distance = EVENT_DATE - now;

    if (distance <= 0) {
      countdownContainer.innerHTML = `
        <div class="col-span-4 rounded-2xl border-2 border-gold bg-gradient-to-r from-orange-adv to-gold p-4 text-bark shadow">
          <p class="font-display text-2xl font-bold">¡HOY ES LA GRAN FIESTA DE MAEL!</p>
        </div>
      `;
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
  // 3. MÚSICA DE FONDO AUTOMÁTICA EN LOOP
  // ==========================================
  const audio = document.getElementById('bg-audio');

  if (audio) {
    audio.loop = true;

    const tryPlayAudio = () => {
      audio.play().catch(() => {
        // Si el navegador bloquea el autoplay con sonido, se activará en la primera interacción
      });
    };

    tryPlayAudio();

    const unlockAudio = () => {
      audio.play().then(() => {
        document.removeEventListener('pointerdown', unlockAudio);
        document.removeEventListener('touchstart', unlockAudio);
        document.removeEventListener('keydown', unlockAudio);
      }).catch(() => {});
    };

    document.addEventListener('pointerdown', unlockAudio, { passive: true });
    document.addEventListener('touchstart', unlockAudio, { passive: true });
    document.addEventListener('keydown', unlockAudio);
  }

  // ==========================================
  // 4. CONFIRMACIÓN POR WHATSAPP (RSVP)
  // ==========================================
  const guestInput = document.getElementById('guest-name');
  const whatsappBtn = document.getElementById('whatsapp-btn');

  whatsappBtn.addEventListener('click', () => {
    const guestName = guestInput.value.trim();
    const intro = guestName
      ? `¡Hola! Soy *${guestName}*.`
      : `¡Hola!`;

    const message = `${intro} Confirmo con mucha emoción mi asistencia al cumpleaños #4 de *Mael* (PAW Patrol: La Dino Película) el viernes 15 de enero de 2027 en *Salón Maguie*. ¡Ahí nos vemos!`;
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  });
});
