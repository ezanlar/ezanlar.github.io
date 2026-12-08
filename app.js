const translations = {
  tr: {
    skip: 'İçeriğe geç', day: 'Namaz vakitleri', qibla: 'Kıble', dhikr: 'Zikir',
    language: 'Dil', get: 'Uygulamayı indir', kicker: 'ANDROID İÇİN NAMAZ VAKİTLERİ',
    headline: 'Namaza', headline2: 'vakit ayır.',
    lead: 'Bulunduğun yerin namaz vakitlerini takip et, kıbleyi bul ve zikirlerini say.',
    play: 'Google Play’den indir', choose: 'Günün vakitlerini keşfet',
    fajr: 'İmsak', sunrise: 'Güneş', dhuhr: 'Öğle', asr: 'İkindi', maghrib: 'Akşam', isha: 'Yatsı',
    qTitle: 'Mekke’nin yönünü bul.', qBody: 'Nerede olursan ol, namaz için kıble pusulasını aç.',
    qAlt: 'Ezanlar uygulamasındaki kıble pusulası',
    dTitle: 'Kendi ritminde zikret.', dBody: 'Sayacı burada dene. Uygulamada da her an elinin altında.',
    demo: 'Zikirmatik önizlemesi', reset: 'Sıfırla', count: 'Zikir sayısı', tap: 'Saymak için dokun',
    end: 'Android için Ezanlar', endBody: 'Türkçe, İngilizce, Almanca ve Arapça kullanılabilir.', contact: 'İletişim',
    moments: ['Şafak öncesi', 'Gün doğumu', 'Gün ortası', 'Öğleden sonra', 'Gün batımı', 'Gece']
  },
  de: {
    skip: 'Zum Inhalt', day: 'Gebetszeiten', qibla: 'Qibla', dhikr: 'Dhikr',
    language: 'Sprache', get: 'App herunterladen', kicker: 'GEBETSZEITEN FÜR ANDROID',
    headline: 'Nimm dir Zeit', headline2: 'für dein Gebet.',
    lead: 'Behalte deine lokalen Gebetszeiten im Blick, finde die Qibla und zähle deinen Dhikr.',
    play: 'Bei Google Play herunterladen', choose: 'Entdecke den Tag',
    fajr: 'Fajr', sunrise: 'Sonnenaufgang', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Ischa',
    qTitle: 'Finde die Richtung nach Mekka.', qBody: 'Öffne den Qibla-Kompass, um dich für das Gebet auszurichten, egal wo du gerade bist.',
    qAlt: 'Der Qibla-Kompass in Ezanlar',
    dTitle: 'Zähle deinen Dhikr in deinem Tempo.', dBody: 'Probiere den Zähler hier aus. In der App hast du ihn immer zur Hand.',
    demo: 'Zähler ausprobieren', reset: 'Zurücksetzen', count: 'Dhikr-Zählerstand', tap: 'Zum Zählen tippen',
    end: 'Ezanlar für Android', endBody: 'Verfügbar auf Deutsch, Englisch, Türkisch und Arabisch.', contact: 'Kontakt',
    moments: ['Vor der Morgendämmerung', 'Morgens', 'Mittags', 'Nachmittags', 'Sonnenuntergang', 'Nachts']
  },
  ar: {
    skip: 'انتقل إلى المحتوى', day: 'أوقات الصلاة', qibla: 'القبلة', dhikr: 'الذكر',
    language: 'اللغة', get: 'حمّل التطبيق', kicker: 'أوقات الصلاة لأجهزة أندرويد',
    headline: 'أفسح وقتاً', headline2: 'للصلاة.',
    lead: 'تابع أوقات الصلاة في موقعك، وحدد اتجاه القبلة، واحسب أذكارك.',
    play: 'حمّل من Google Play', choose: 'استكشف أوقات اليوم',
    fajr: 'الفجر', sunrise: 'الشروق', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء',
    qTitle: 'تعرّف على اتجاه مكة.', qBody: 'افتح بوصلة القبلة لتحديد اتجاه الصلاة أينما كنت.',
    qAlt: 'بوصلة القبلة في تطبيق Ezanlar',
    dTitle: 'احسب أذكارك على مهل.', dBody: 'جرّب العدّاد هنا. ستجده في التطبيق متى احتجت إليه.',
    demo: 'جرّب عدّاد الذكر', reset: 'إعادة ضبط', count: 'عدد الأذكار', tap: 'اضغط للعدّ',
    end: 'Ezanlar لأجهزة أندرويد', endBody: 'متاح بالعربية والإنجليزية والتركية والألمانية.', contact: 'تواصل معنا',
    moments: ['قبل الفجر', 'شروق الشمس', 'منتصف النهار', 'بعد الظهر', 'غروب الشمس', 'الليل']
  }
};

const copyNodes = [...document.querySelectorAll('[data-copy]')];
const labelNodes = [...document.querySelectorAll('[data-label]')];
const altNodes = [...document.querySelectorAll('[data-alt]')];
translations.en = {
  ...Object.fromEntries(copyNodes.map(node => [node.dataset.copy, node.textContent])),
  ...Object.fromEntries(labelNodes.map(node => [node.dataset.label, node.getAttribute('aria-label')])),
  ...Object.fromEntries(altNodes.map(node => [node.dataset.alt, node.alt])),
  moments: ['Before dawn', 'Daybreak', 'Midday', 'Afternoon', 'Sunset', 'Night']
};

const phases = [
  { key: 'fajr', image: 'imsak', accent: '#bedbff' },
  { key: 'sunrise', image: 'gunes', accent: '#ffd69e' },
  { key: 'dhuhr', image: 'ogle', accent: '#b8e4ff' },
  { key: 'asr', image: 'ikindi', accent: '#ffdbab' },
  { key: 'maghrib', image: 'aksam', accent: '#ffce90' },
  { key: 'isha', image: 'yatsi', accent: '#dad3ff' }
];
const languageSelect = document.querySelector('#language');
const hero = document.querySelector('.hero');
const phaseLabel = document.querySelector('#phase-label');
const phaseButtons = [...document.querySelectorAll('[data-phase]')];
const countDisplay = document.querySelector('#count');
const reset = document.querySelector('#reset');

let locale = 'en';
let phaseIndex = 4;
let count = 0;
let imageRequest = 0;

function updatePhaseLabel() {
  const copy = translations[locale];
  phaseLabel.textContent = `${copy[phases[phaseIndex].key]} · ${copy.moments[phaseIndex]}`;
}

function renderCount() {
  countDisplay.textContent = count.toLocaleString(locale);
  reset.disabled = count === 0;
}

function applyLocale(requested) {
  locale = Object.hasOwn(translations, requested) ? requested : 'en';
  const copy = translations[locale];
  document.documentElement.lang = locale;
  document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  languageSelect.value = locale;
  copyNodes.forEach(node => { node.textContent = copy[node.dataset.copy]; });
  labelNodes.forEach(node => node.setAttribute('aria-label', copy[node.dataset.label]));
  altNodes.forEach(node => { node.alt = copy[node.dataset.alt]; });
  updatePhaseLabel();
  renderCount();
}

async function changePhase(index) {
  const request = ++imageRequest;
  if (index === phaseIndex) return;
  const phase = phases[index];
  const pendingImage = document.querySelector('.scene-image:not(.active)');
  pendingImage.src = `images/${phase.image}_bg.webp`;
  try {
    await pendingImage.decode();
  } catch {
    return;
  }
  if (request !== imageRequest) return;
  document.querySelector('.scene-image.active').classList.remove('active');
  pendingImage.classList.add('active');
  phaseIndex = index;
  hero.style.setProperty('--phase', phase.accent);
  phaseButtons.forEach((button, position) => button.setAttribute('aria-pressed', position === index));
  updatePhaseLabel();
}

phaseButtons.forEach((button, index) => {
  button.addEventListener('click', () => changePhase(index));
});
languageSelect.addEventListener('change', () => applyLocale(languageSelect.value));
document.querySelector('#increment').addEventListener('click', () => {
  count += 1;
  renderCount();
});
reset.addEventListener('click', () => {
  count = 0;
  renderCount();
  document.querySelector('#increment').focus();
});
applyLocale(new URLSearchParams(location.search).get('lang'));

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('pending');
      observer.unobserve(entry.target);
    });
  }, { threshold: .12 });
  document.querySelectorAll('[data-reveal]').forEach(node => {
    node.classList.add('pending');
    observer.observe(node);
  });

  const framedImage = document.querySelector('.qibla-art');
  let frame = 0;
  function moveImages() {
    frame = 0;
    if (reducedMotion.matches) return;
    const heroDrift = Math.min(85, Math.max(0, -hero.getBoundingClientRect().top * .16));
    hero.style.setProperty('--drift', `${heroDrift}px`);
    const bounds = framedImage.getBoundingClientRect();
    const relativeCenter = innerHeight / 2 - bounds.top - bounds.height / 2;
    const imageDrift = Math.max(-35, Math.min(35, relativeCenter * .08));
    framedImage.style.setProperty('--drift', `${imageDrift}px`);
  }
  addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(moveImages);
  }, { passive: true });
  moveImages();
}
