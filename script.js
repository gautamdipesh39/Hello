const photoCaptions = [
  'A little piece of our story', 'One of my favorite smiles', 'A moment I want to keep',
  'Just happy to be beside you', 'My favorite kind of picture', 'A memory with my girl',
  'Us, making a little moment lovely', 'A day worth remembering', 'A little closeness, a lot of love',
  'One for the memory book', 'The best company is yours', 'A frame full of us',
  'Another reason I’m grateful', 'The world is softer with you', 'Our kind of beautiful',
  'Here’s to all the moments ahead', 'My favorite person, always', 'This one makes me smile',
  'To our next chapter, my sanu'
];
const photoCount = 19;
const chapters = [
  ['welcome', 'A LITTLE SURPRISE'], ['christmas', 'CHRISTMAS MAGIC'],
  ['memories', 'OUR BEAUTIFUL JOURNEY'], ['gifts', 'A LITTLE BOX OF COMFORT'],
  ['letter', 'A NOTE FROM MY HEART'], ['finale', 'HERE’S TO US']
];
const letterParagraphs = [
  'Having you back in my life is the most beautiful Christmas gift I could ask for. I’m so grateful we found our way back to each other, and for every memory that brought us here.',
  'I want to love you with more care, patience, honesty, and respect. I know a new beginning is something we build gently, through listening, learning, and showing up for each other day by day.',
  'I want to be a reason behind your smile and make you feel special—not just today, but in all the little ordinary moments too. I’m excited for the memories still ahead of us and the future we can keep growing toward together.',
  'Merry Christmas, my beautiful lady. I love you so much, my sanu. Here’s to our new beginning. ❤️🫶'
];

document.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => setTimeout(() => loader.classList.add('hide'), 450));
  setTimeout(() => loader.classList.add('hide'), 2400);

  // Snow is drawn on one light canvas so it stays smooth on phones.
  const canvas = document.getElementById('snow');
  const ctx = canvas.getContext('2d');
  let flakes = [];
  function resizeSnow() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(innerWidth * ratio);
    canvas.height = Math.round(innerHeight * ratio);
    canvas.style.width = `${innerWidth}px`;
    canvas.style.height = `${innerHeight}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    flakes = Array.from({ length: Math.min(65, Math.round(innerWidth / 7)) }, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      r: Math.random() * 2.1 + .6, speed: Math.random() * .65 + .28,
      drift: (Math.random() - .5) * .45, alpha: Math.random() * .55 + .2
    }));
  }
  function snowFrame() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const flake of flakes) {
      ctx.beginPath(); ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,239,247,${flake.alpha})`; ctx.fill();
      flake.y += flake.speed; flake.x += flake.drift;
      if (flake.y > innerHeight + 5) { flake.y = -5; flake.x = Math.random() * innerWidth; }
      if (flake.x < -5) flake.x = innerWidth + 5;
      if (flake.x > innerWidth + 5) flake.x = -5;
    }
    requestAnimationFrame(snowFrame);
  }
  resizeSnow(); snowFrame(); window.addEventListener('resize', resizeSnow, { passive: true });

  // Each section is a chapter; the side dots follow the chapter in view.
  const sections = chapters.map(([id]) => document.getElementById(id));
  const navDots = [...document.querySelectorAll('.nav-dot')];
  const chapterLabel = document.getElementById('chapterLabel');
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const index = sections.indexOf(entry.target);
      navDots.forEach((dot, i) => dot.classList.toggle('current', i === index));
      chapterLabel.textContent = chapters[index][1];
      entry.target.classList.add('reveal');
      if (entry.target.id === 'letter') startLetter();
    });
  }, { threshold: .35 });
  sections.forEach(section => sectionObserver.observe(section));
  document.querySelectorAll('[data-next]').forEach(button => button.addEventListener('click', () => {
    document.getElementById('christmas').scrollIntoView({ behavior: 'smooth' });
  }));

  // Memory gallery supports arrows, dots, keyboard and touch swipes.
  const image = document.getElementById('memoryPhoto');
  const count = document.getElementById('photoCount');
  const caption = document.getElementById('photoCaption');
  const dots = document.getElementById('galleryDots');
  let currentPhoto = 0;
  const photoButtons = Array.from({ length: photoCount }, (_, i) => {
    const button = document.createElement('button');
    button.type = 'button'; button.setAttribute('aria-label', `Show memory ${i + 1}`);
    button.addEventListener('click', () => showPhoto(i)); dots.append(button); return button;
  });
  function showPhoto(index) {
    currentPhoto = (index + photoCount) % photoCount;
    image.src = `assets/memories/memory-${String(currentPhoto + 1).padStart(2, '0')}.jpeg`;
    image.alt = `Memory ${currentPhoto + 1} of Kritika and Dipesh`;
    count.textContent = `${String(currentPhoto + 1).padStart(2, '0')} / ${photoCount}`;
    caption.textContent = photoCaptions[currentPhoto] || 'A little piece of our story';
    photoButtons.forEach((dot, i) => dot.classList.toggle('active', i === currentPhoto));
  }
  document.getElementById('prevPhoto').addEventListener('click', () => showPhoto(currentPhoto - 1));
  document.getElementById('nextPhoto').addEventListener('click', () => showPhoto(currentPhoto + 1));
  showPhoto(0);
  let touchStartX = 0;
  image.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
  image.addEventListener('touchend', event => {
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) > 45) showPhoto(currentPhoto + (distance < 0 ? 1 : -1));
  }, { passive: true });
  image.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1);
    if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
  });

  // Gift notes reveal on tap and make a small heart burst.
  const giftMessage = document.getElementById('giftMessage');
  document.querySelectorAll('.gift-card').forEach(card => card.addEventListener('click', () => {
    document.querySelectorAll('.gift-card').forEach(item => item.classList.remove('open'));
    card.classList.add('open'); giftMessage.textContent = card.dataset.message; giftMessage.classList.add('show');
    const burst = document.getElementById('heartBurst'); burst.replaceChildren();
    for (let i = 0; i < 8; i++) {
      const heart = document.createElement('span'); heart.className = 'burst-heart'; heart.textContent = i % 2 ? '♡' : '♥';
      heart.style.left = `${35 + Math.random() * 30}%`; heart.style.animationDelay = `${Math.random() * .2}s`; burst.append(heart);
    }
  }));

  // Type the letter the first time it comes into view.
  const letterBody = document.getElementById('letterBody');
  let typing = false;
  function startLetter() {
    if (typing || letterBody.dataset.done) return;
    typing = true; letterBody.replaceChildren(); let paragraphIndex = 0; let charIndex = 0;
    const paragraph = document.createElement('p'); letterBody.append(paragraph);
    const cursor = document.createElement('span'); cursor.className = 'cursor'; cursor.setAttribute('aria-hidden', 'true'); paragraph.append(cursor);
    function typeNext() {
      const fullText = letterParagraphs[paragraphIndex];
      if (charIndex < fullText.length) {
        cursor.before(document.createTextNode(fullText[charIndex++]));
        setTimeout(typeNext, fullText[charIndex - 1] === ' ' ? 17 : 29);
      } else if (paragraphIndex < letterParagraphs.length - 1) {
        cursor.remove(); paragraphIndex++; charIndex = 0;
        const nextParagraph = document.createElement('p'); letterBody.append(nextParagraph); nextParagraph.append(cursor); typeNext();
      } else {
        cursor.remove(); letterBody.dataset.done = 'true'; typing = false;
      }
    }
    typeNext();
  }
  document.getElementById('replayLetter').addEventListener('click', () => { letterBody.dataset.done = ''; typing = false; startLetter(); });

  // Native share sheet makes it easy to send the surprise from a phone.
  document.getElementById('shareButton').addEventListener('click', async () => {
    const data = { title: 'For my Sanu, Kritika ♡', text: 'A little Christmas surprise, made with love.', url: location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else if (navigator.clipboard) { await navigator.clipboard.writeText(location.href); document.getElementById('shareButton').querySelector('span').textContent = 'Copied!'; }
    } catch (error) { if (error.name !== 'AbortError') console.info('Share was not available.'); }
  });
  document.getElementById('replayAll').addEventListener('click', () => {
    sections.forEach(section => section.classList.remove('reveal'));
    document.getElementById('welcome').scrollIntoView({ behavior: 'smooth' });
    showPhoto(0); giftMessage.classList.remove('show');
  });
});
