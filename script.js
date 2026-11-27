(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heartColors = ['#ff6b9d', '#ff9ec7', '#b98cff', '#ffc857', '#ff8a5c', '#ffb3d1'];

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  function syncScrollLock() {
    const anyOpen = !!document.querySelector('.lightbox.open, .letter-modal.open, .secret-modal.open');
    document.body.classList.toggle('modal-open', anyOpen);
  }

  function burstHearts(count) {
    if (reduceMotion) return;
    const colors = ['#ff6b9d', '#ffc857', '#b98cff', '#ff8a5c', '#ff9ec7', '#ffffff'];
    const container = document.createElement('div');
    container.className = 'confetti';
    for (let i = 0; i < count; i += 1) {
      const heart = document.createElement('span');
      heart.textContent = Math.random() > 0.22 ? '♥' : '✦';
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.color = colors[Math.floor(Math.random() * colors.length)];
      heart.style.fontSize = 12 + Math.random() * 24 + 'px';
      heart.style.animationDuration = 2.8 + Math.random() * 2.6 + 's';
      heart.style.animationDelay = Math.random() * 0.7 + 's';
      heart.style.setProperty('--drift', (Math.random() - 0.5) * 220 + 'px');
      container.appendChild(heart);
    }
    document.body.appendChild(container);
    window.setTimeout(() => container.remove(), 6500);
  }

  const intro = document.getElementById('intro');
  const enterBtn = document.getElementById('enter-btn');
  const introSkip = document.getElementById('intro-skip');
  const musicToggle = document.getElementById('music-toggle');

  if (intro) {
    document.body.classList.add('intro-open');

    const closeIntro = () => {
      if (intro.classList.contains('hidden')) return;
      intro.classList.add('hidden');
      document.body.classList.remove('intro-open');
      window.setTimeout(() => {
        intro.style.display = 'none';
      }, 950);
      if (musicToggle) {
        musicToggle.classList.add('nudge');
        window.setTimeout(() => musicToggle.classList.remove('nudge'), 6500);
      }
    };

    if (enterBtn) enterBtn.addEventListener('click', closeIntro);
    if (introSkip) introSkip.addEventListener('click', closeIntro);
  }

  function hideLoader() {
    const loader = document.getElementById('loader');
    if (!loader || loader.classList.contains('hidden')) return;
    loader.classList.add('hidden');
    window.setTimeout(() => loader.remove(), 900);
  }

  window.addEventListener('load', () => window.setTimeout(hideLoader, 450));
  window.setTimeout(hideLoader, 4200);

  const nav = document.getElementById('nav');
  const progress = document.getElementById('progress');

  function onScroll() {
    const y = window.scrollY || window.pageYOffset || 0;
    if (nav) nav.classList.toggle('scrolled', y > 30);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + '%';
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -50px 0px' });
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  const typeEl = document.getElementById('typewriter');
  if (typeEl) {
    const words = ['cutest', 'safest place', 'whole heart', 'forever', 'home', 'favourite person'];
    if (reduceMotion) {
      typeEl.textContent = words[0];
    } else {
      typeEl.textContent = '';
      let wordIndex = 0;
      let charIndex = 0;
      let deleting = false;

      const typeTick = () => {
        const word = words[wordIndex];
        if (!deleting) {
          charIndex += 1;
          typeEl.textContent = word.slice(0, charIndex);
          if (charIndex === word.length) {
            deleting = true;
            window.setTimeout(typeTick, 1900);
            return;
          }
          window.setTimeout(typeTick, 85 + Math.random() * 60);
        } else {
          charIndex -= 1;
          typeEl.textContent = word.slice(0, charIndex);
          if (charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            window.setTimeout(typeTick, 380);
            return;
          }
          window.setTimeout(typeTick, 42);
        }
      };

      window.setTimeout(typeTick, 1100);
    }
  }

  const canvas = document.getElementById('hearts-canvas');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let hearts = [];
    let time = 0;

    const makeHeart = (initial) => ({
      x: Math.random() * width,
      y: initial ? Math.random() * height : height + 30 + Math.random() * 60,
      size: 5 + Math.random() * 13,
      speed: 0.3 + Math.random() * 0.85,
      sway: 14 + Math.random() * 34,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.1 + Math.random() * 0.32,
      color: heartColors[Math.floor(Math.random() * heartColors.length)],
      rotation: (Math.random() - 0.5) * 0.5
    });

    const drawHeart = (x, y, size, color, alpha, rotation) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.scale(size, size);
      ctx.beginPath();
      ctx.moveTo(0, -0.3);
      ctx.bezierCurveTo(0.35, -0.95, 1.15, -0.3, 0.55, 0.3);
      ctx.bezierCurveTo(0.3, 0.55, 0, 0.75, 0, 1);
      ctx.bezierCurveTo(0, 0.75, -0.3, 0.55, -0.55, 0.3);
      ctx.bezierCurveTo(-1.15, -0.3, -0.35, -0.95, 0, -0.3);
      ctx.closePath();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
    };

    const setupCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(34, Math.max(12, Math.round(width / 46)));
      hearts = Array.from({ length: count }, () => makeHeart(true));
    };

    const animateHearts = () => {
      time += 0.012;
      ctx.clearRect(0, 0, width, height);
      hearts.forEach((heart) => {
        heart.y -= heart.speed;
        if (heart.y < -50) {
          Object.assign(heart, makeHeart(false));
        }
        const swayX = Math.sin(time + heart.phase) * heart.sway;
        const tilt = heart.rotation + Math.sin(time + heart.phase) * 0.2;
        drawHeart(heart.x + swayX, heart.y, heart.size, heart.color, heart.alpha, tilt);
      });
      window.requestAnimationFrame(animateHearts);
    };

    setupCanvas();
    if (!reduceMotion) {
      window.requestAnimationFrame(animateHearts);
    }

    window.addEventListener('resize', () => {
      setupCanvas();
    });
  }

  let lastSparkle = 0;
  document.addEventListener('pointermove', (event) => {
    if (reduceMotion || event.pointerType === 'touch') return;
    const now = performance.now();
    if (now - lastSparkle < 80) return;
    lastSparkle = now;
    const sparkle = document.createElement('span');
    sparkle.className = 'sparkle';
    sparkle.textContent = Math.random() > 0.55 ? '♥' : '✦';
    sparkle.style.left = event.clientX + 'px';
    sparkle.style.top = event.clientY + 'px';
    sparkle.style.color = heartColors[Math.floor(Math.random() * heartColors.length)];
    sparkle.style.fontSize = 8 + Math.random() * 10 + 'px';
    document.body.appendChild(sparkle);
    window.setTimeout(() => sparkle.remove(), 850);
  });

  const polaroids = Array.from(document.querySelectorAll('.polaroid'));
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCaption = document.getElementById('lb-caption');
  const lbClose = document.getElementById('lb-close');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');
  let lightboxIndex = 0;
  let lightboxTrigger = null;

  const galleryItems = polaroids.map((polaroid) => ({
    full: polaroid.getAttribute('data-full'),
    caption: polaroid.getAttribute('data-caption')
  }));

  function preloadNeighbors() {
    if (!galleryItems.length) return;
    [1, -1].forEach((offset) => {
      const item = galleryItems[(lightboxIndex + offset + galleryItems.length) % galleryItems.length];
      if (item && item.full) {
        const image = new Image();
        image.src = item.full;
      }
    });
  }

  function renderLightbox() {
    const item = galleryItems[lightboxIndex];
    if (!item) return;
    if (lbImg) {
      lbImg.src = item.full;
      lbImg.alt = item.caption || '';
    }
    if (lbCaption) lbCaption.textContent = item.caption || '';
    preloadNeighbors();
  }

  function openLightbox(index) {
    if (!lightbox || !galleryItems.length) return;
    lightboxTrigger = document.activeElement;
    lightboxIndex = (index + galleryItems.length) % galleryItems.length;
    renderLightbox();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    syncScrollLock();
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    syncScrollLock();
    if (lightboxTrigger && typeof lightboxTrigger.focus === 'function') {
      lightboxTrigger.focus();
    }
    lightboxTrigger = null;
  }

  function stepLightbox(direction) {
    if (!galleryItems.length) return;
    lightboxIndex = (lightboxIndex + direction + galleryItems.length) % galleryItems.length;
    renderLightbox();
  }

  polaroids.forEach((polaroid, index) => {
    polaroid.addEventListener('click', () => openLightbox(index));
    polaroid.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(index);
      }
    });
  });

  if (lightbox) {
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', () => stepLightbox(-1));
    if (lbNext) lbNext.addEventListener('click', () => stepLightbox(1));
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  const quoteText = document.getElementById('quote-text');
  const quoteDots = document.getElementById('quote-dots');
  if (quoteText && quoteDots) {
    const quotes = [
      'In your smile, I see something more beautiful than the stars.',
      'I love you not only for what you are, but for what I am when I am with you.',
      'You are my today and all of my tomorrows.',
      'If I know what love is, it is because of you.',
      'My heart is, and always will be, yours.',
      'With you, every ordinary day feels like a love song.',
      'You are my favourite thought and my sweetest dream.',
      'I found my forever the day I found you.'
    ];
    let quoteIndex = 0;
    let quoteTimer = null;
    const dots = [];

    quotes.forEach((quote, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'quote-dot' + (index === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Love whisper ' + (index + 1));
      dot.addEventListener('click', () => {
        showQuote(index);
        restartQuoteTimer();
      });
      quoteDots.appendChild(dot);
      dots.push(dot);
    });

    function showQuote(index) {
      if (index === quoteIndex) {
        dots.forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === index));
        return;
      }
      quoteIndex = index;
      quoteText.classList.add('switching');
      window.setTimeout(() => {
        quoteText.textContent = quotes[index];
        quoteText.classList.remove('switching');
      }, 380);
      dots.forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === index));
    }

    function restartQuoteTimer() {
      if (quoteTimer) window.clearInterval(quoteTimer);
      if (!reduceMotion) {
        quoteTimer = window.setInterval(() => {
          showQuote((quoteIndex + 1) % quotes.length);
        }, 5500);
      }
    }

    quoteText.textContent = quotes[0];
    restartQuoteTimer();

    const quoteCard = quoteText.closest('.quote-card');
    if (quoteCard) {
      quoteCard.addEventListener('pointerenter', () => {
        if (quoteTimer) window.clearInterval(quoteTimer);
      });
      quoteCard.addEventListener('pointerleave', restartQuoteTimer);
    }
  }

  document.querySelectorAll('.flip-card').forEach((card) => {
    const toggleCard = () => card.classList.toggle('flipped');
    card.addEventListener('click', toggleCard);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleCard();
      }
    });
  });

  const envelope = document.getElementById('open-letter');
  const letterModal = document.getElementById('letter-modal');
  const closeLetterBtn = document.getElementById('close-letter');
  let letterTimer = null;

  function openLetterModal() {
    if (!letterModal || letterModal.classList.contains('open')) return;
    if (envelope) {
      envelope.classList.add('opening');
      envelope.setAttribute('aria-expanded', 'true');
    }
    window.clearTimeout(letterTimer);
    letterTimer = window.setTimeout(() => {
      letterModal.classList.add('open');
      letterModal.setAttribute('aria-hidden', 'false');
      syncScrollLock();
      if (closeLetterBtn) closeLetterBtn.focus();
    }, reduceMotion ? 0 : 420);
  }

  function closeLetterModal() {
    if (!letterModal || !letterModal.classList.contains('open')) return;
    letterModal.classList.remove('open');
    letterModal.setAttribute('aria-hidden', 'true');
    if (envelope) {
      envelope.classList.remove('opening');
      envelope.setAttribute('aria-expanded', 'false');
    }
    syncScrollLock();
    if (envelope) envelope.focus();
  }

  if (envelope) envelope.addEventListener('click', openLetterModal);
  if (closeLetterBtn) closeLetterBtn.addEventListener('click', closeLetterModal);
  if (letterModal) {
    letterModal.addEventListener('click', (event) => {
      if (event.target === letterModal) closeLetterModal();
    });
  }

  const secretBtn = document.getElementById('secret-btn');
  const secretModal = document.getElementById('secret-modal');
  const closeSecretBtn = document.getElementById('close-secret');

  function openSecretModal() {
    if (!secretModal) return;
    secretModal.classList.add('open');
    secretModal.setAttribute('aria-hidden', 'false');
    syncScrollLock();
    burstHearts(28);
    if (closeSecretBtn) closeSecretBtn.focus();
  }

  function closeSecretModal() {
    if (!secretModal || !secretModal.classList.contains('open')) return;
    secretModal.classList.remove('open');
    secretModal.setAttribute('aria-hidden', 'true');
    syncScrollLock();
    if (secretBtn) secretBtn.focus();
  }

  if (secretBtn) secretBtn.addEventListener('click', openSecretModal);
  if (closeSecretBtn) closeSecretBtn.addEventListener('click', closeSecretModal);
  if (secretModal) {
    secretModal.addEventListener('click', (event) => {
      if (event.target === secretModal) closeSecretModal();
    });
  }

  const candles = Array.from(document.querySelectorAll('.candle'));
  const wishCard = document.getElementById('wish-card');
  const wishHint = document.getElementById('wish-hint');
  const wishBtn = document.getElementById('wish-btn');
  const wishMessage = document.getElementById('wish-message');
  let wishMade = false;

  const allCandlesLit = () => candles.length > 0 && candles.every((candle) => candle.classList.contains('lit'));

  function updateWishHint() {
    if (!wishHint || wishMade) return;
    if (allCandlesLit()) {
      wishHint.textContent = 'Now close your eyes and make a wish, my love…';
    } else {
      wishHint.textContent = 'Tap the candles to light them, then close your eyes and make a wish.';
    }
  }

  function resetWish() {
    wishMade = false;
    if (wishMessage) {
      wishMessage.classList.remove('show');
      wishMessage.textContent = '';
    }
    if (wishBtn) wishBtn.textContent = 'I made a wish ♥';
    if (wishHint) wishHint.textContent = 'Tap the candles to light them, then close your eyes and make a wish.';
  }

  candles.forEach((candle) => {
    candle.addEventListener('click', () => {
      if (wishMade) resetWish();
      candle.classList.remove('blown');
      candle.classList.toggle('lit');
      candle.setAttribute('aria-pressed', candle.classList.contains('lit') ? 'true' : 'false');
      updateWishHint();
    });
  });

  if (wishBtn) {
    wishBtn.addEventListener('click', () => {
      if (wishMade) {
        resetWish();
        return;
      }
      if (!allCandlesLit()) {
        if (wishHint) wishHint.textContent = 'Light all three candles first, my love.';
        if (wishCard) {
          wishCard.classList.remove('shake');
          void wishCard.offsetWidth;
          wishCard.classList.add('shake');
          window.setTimeout(() => wishCard.classList.remove('shake'), 550);
        }
        return;
      }
      candles.forEach((candle) => {
        candle.classList.remove('lit');
        candle.classList.add('blown');
        candle.setAttribute('aria-pressed', 'false');
      });
      wishMade = true;
      if (wishHint) wishHint.textContent = 'Some wishes are too precious to say out loud.';
      if (wishMessage) {
        wishMessage.textContent = 'Wish sealed with a thousand kisses. I will spend forever trying to make it come true. ♥';
        wishMessage.classList.add('show');
      }
      wishBtn.textContent = 'Make another wish ♥';
      burstHearts(45);
      window.setTimeout(() => {
        candles.forEach((candle) => candle.classList.remove('blown'));
      }, 1400);
    });
  }

  const noBtn = document.getElementById('no-btn');
  const answerZone = document.getElementById('answer-zone');
  const yesBtn = document.getElementById('yes-btn');
  const foreverQuestion = document.getElementById('forever-question');

  if (noBtn) {
    const noLabels = ['No', 'Are you sure?', 'Think again ♥', 'Last chance...', 'You cannot escape ♥'];
    let noIndex = 0;

    const dodge = () => {
      const maxX = Math.min(240, window.innerWidth * 0.42);
      const x = (Math.random() - 0.5) * 2 * maxX;
      const y = (Math.random() - 0.5) * 70;
      const rotation = (Math.random() - 0.5) * 18;
      noBtn.style.transform = 'translate(' + x + 'px, ' + y + 'px) rotate(' + rotation + 'deg)';
      noIndex = Math.min(noIndex + 1, noLabels.length - 1);
      noBtn.textContent = noLabels[noIndex];
    };

    noBtn.addEventListener('pointerenter', dodge);
    noBtn.addEventListener('focus', dodge);
    noBtn.addEventListener('click', (event) => {
      event.preventDefault();
      dodge();
    });
  }

  if (yesBtn && answerZone) {
    yesBtn.addEventListener('click', () => {
      burstHearts(70);
      if (foreverQuestion) foreverQuestion.textContent = 'You just made me the happiest person alive.';
      answerZone.innerHTML = '<p class="yes-message">I knew it. Forever and always, my love. ♥</p>';
    });
  }

  const foreverSection = document.getElementById('forever');
  const loveFill = document.getElementById('love-fill');
  const lovePercent = document.getElementById('love-percent');
  const loveLabel = document.querySelector('.love-meter-label');
  let meterStarted = false;

  function animateLoveMeter() {
    if (meterStarted || !loveFill || !lovePercent) return;
    meterStarted = true;

    if (reduceMotion) {
      loveFill.style.width = '100%';
      lovePercent.textContent = '∞';
      lovePercent.classList.add('infinity');
      if (loveLabel) loveLabel.textContent = 'beyond every number, every lifetime';
      return;
    }

    loveFill.style.width = '100%';
    const duration = 2200;
    const start = performance.now();

    const countUp = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      lovePercent.textContent = Math.round(progress * 100) + '%';
      if (progress < 1) {
        window.requestAnimationFrame(countUp);
      } else {
        window.setTimeout(() => {
          lovePercent.textContent = '∞';
          lovePercent.classList.add('infinity');
          if (loveLabel) loveLabel.textContent = 'beyond every number, every lifetime';
        }, 350);
      }
    };

    window.requestAnimationFrame(countUp);
  }

  if (foreverSection) {
    if ('IntersectionObserver' in window) {
      const meterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateLoveMeter();
            meterObserver.disconnect();
          }
        });
      }, { threshold: 0.3 });
      meterObserver.observe(foreverSection);
    } else {
      animateLoveMeter();
    }
  }

  if (musicToggle) {
    const musicText = musicToggle.querySelector('.music-text');
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    const stepDuration = 0.34;
    const melody = [
      [72, 76, 79, 83, 79, 76, 72, 76],
      [69, 72, 76, 79, 76, 72, 69, 72],
      [65, 69, 72, 76, 72, 69, 65, 69],
      [67, 71, 74, 79, 74, 71, 67, 71]
    ];
    const bassNotes = [48, 45, 41, 43];
    let audioCtx = null;
    let masterGain = null;
    let toneFilter = null;
    let delayNode = null;
    let schedulerId = null;
    let nextNoteTime = 0;
    let stepIndex = 0;
    let musicOn = false;

    const midiToFreq = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

    const initAudio = () => {
      if (!AudioContextClass) return false;
      audioCtx = new AudioContextClass();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.0001;

      toneFilter = audioCtx.createBiquadFilter();
      toneFilter.type = 'lowpass';
      toneFilter.frequency.value = 4200;

      delayNode = audioCtx.createDelay(1);
      delayNode.delayTime.value = 0.32;
      const feedback = audioCtx.createGain();
      feedback.gain.value = 0.26;
      const wet = audioCtx.createGain();
      wet.gain.value = 0.3;

      toneFilter.connect(masterGain);
      delayNode.connect(feedback);
      feedback.connect(delayNode);
      delayNode.connect(wet);
      wet.connect(masterGain);
      masterGain.connect(audioCtx.destination);
      return true;
    };

    const playTone = (frequency, startTime, duration, volume) => {
      if (!audioCtx || !toneFilter || !delayNode) return;
      const osc = audioCtx.createOscillator();
      const shimmer = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const shimmerGain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.value = frequency;
      shimmer.type = 'triangle';
      shimmer.frequency.value = frequency * 2;
      shimmerGain.gain.value = 0.16;

      osc.connect(gain);
      shimmer.connect(shimmerGain);
      shimmerGain.connect(gain);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(volume, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      gain.connect(toneFilter);
      gain.connect(delayNode);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.05);
      shimmer.start(startTime);
      shimmer.stop(startTime + duration + 0.05);
    };

    const scheduleMusic = () => {
      if (!audioCtx || !musicOn) return;
      while (nextNoteTime < audioCtx.currentTime + 0.55) {
        const bar = Math.floor(stepIndex / 8) % melody.length;
        const step = stepIndex % 8;
        playTone(midiToFreq(melody[bar][step]), nextNoteTime, 1.35, step === 0 ? 0.075 : 0.05);
        if (step === 0) {
          playTone(midiToFreq(bassNotes[bar]), nextNoteTime, 2.3, 0.055);
        }
        nextNoteTime += stepDuration;
        stepIndex += 1;
      }
    };

    const startMusic = () => {
      stepIndex = 0;
      nextNoteTime = audioCtx.currentTime + 0.08;
      masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
      masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), audioCtx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.15, audioCtx.currentTime + 1.4);
      if (schedulerId) window.clearInterval(schedulerId);
      schedulerId = window.setInterval(scheduleMusic, 120);
      scheduleMusic();
      musicToggle.classList.add('playing');
      musicToggle.setAttribute('aria-pressed', 'true');
      musicToggle.setAttribute('aria-label', 'Pause background music');
      if (musicText) musicText.textContent = 'music on';
    };

    const stopMusic = () => {
      if (schedulerId) {
        window.clearInterval(schedulerId);
        schedulerId = null;
      }
      if (audioCtx && masterGain) {
        masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
        masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), audioCtx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.6);
      }
      musicToggle.classList.remove('playing');
      musicToggle.setAttribute('aria-pressed', 'false');
      musicToggle.setAttribute('aria-label', 'Play background music');
      if (musicText) musicText.textContent = 'music';
    };

    musicToggle.addEventListener('click', async () => {
      if (!audioCtx && !initAudio()) return;
      try {
        if (audioCtx.state === 'suspended') await audioCtx.resume();
      } catch (error) {
        return;
      }
      musicOn = !musicOn;
      if (musicOn) {
        startMusic();
      } else {
        stopMusic();
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (!audioCtx || !musicOn) return;
      if (document.hidden) {
        if (schedulerId) {
          window.clearInterval(schedulerId);
          schedulerId = null;
        }
        audioCtx.suspend().catch(() => {});
      } else {
        audioCtx.resume().then(() => {
          if (!schedulerId) schedulerId = window.setInterval(scheduleMusic, 120);
          stepIndex = 0;
          nextNoteTime = audioCtx.currentTime + 0.08;
          scheduleMusic();
        }).catch(() => {});
      }
    });
  }

  const replayBtn = document.getElementById('replay-btn');
  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      window.scrollTo(0, 0);
      window.location.reload();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (lightbox && lightbox.classList.contains('open')) closeLightbox();
      if (letterModal && letterModal.classList.contains('open')) closeLetterModal();
      if (secretModal && secretModal.classList.contains('open')) closeSecretModal();
    }
    if (lightbox && lightbox.classList.contains('open')) {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepLightbox(1);
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepLightbox(-1);
      }
    }
  });
})();
