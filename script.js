/* PERSONALIZATION */
const HER_NAME = "Sona";
const YOUR_NAME = "Golu";

/* STATE */
let page = 0;
let typingTimer = null;
let unlockedGift = 1;

/* LETTER CONTENT */
const letterPages = [
`আমার প্রিয় ${HER_NAME}, শুভ জন্মদিন! 🎂❤️
আজকের দিনটা আমার কাছে কোনো উৎসবের চেয়ে কম নয়।
কারণ এই দিনেই তো আমার 'সুখ' পৃথিবীতে এসেছিল।

তোমার ওই মায়াবী চোখ যখন প্রথম দেখেছিলাম,
তখনই আমি তোমার হয়ে গিয়েছিলাম।`,

`তোমার ওই এক চিলতে হাসি
আমার সারাদিন দেখতে ইচ্ছে করে 😌✨
আশা করি কোনো দিনও ছেড়ে যাবে না আমাকে একা রেখে।
সারাটা জীবন যেন এভাবেই হাসিখুশি থাকতে পারো।`,

`জানি না তোমাকে কতটা ভালোবাসি,
তবে এটুকু জানি—তোমাকে ছাড়া আমার পৃথিবীটা বড্ড অসম্পূর্ণ।
কথা দিলাম, সুখে-দুখে সবসময় তোমার ছায়া হয়ে পাশে থাকব।

— ইতি, তোমার ${YOUR_NAME} ❤️`
];

/* INIT */
document.getElementById("askText").innerText = 
  `Do you love me? 🥺`;

document.getElementById("yesText").innerText =
  `This Is For You 🎁💖`;

/* SCREEN CONTROL */
function showScreen(n) {
  for (let i = 1; i <= 5; i++) {
    const s = document.getElementById(`screen-${i}`);
    if (s) {
        s.classList.add("hidden");
        if(i !== 4) s.style.opacity = "1"; 
    }
  }
  document.getElementById(`screen-${n}`).classList.remove("hidden");
}

/* --- Handle YES Button Click (Confetti!) --- */
function handleYesClick() {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });
    setTimeout(() => {
        showScreen(2);
    }, 800);
}

function goToGifts() { showScreen(2); } 
function backToGifts() { showScreen(2); }

function goToCakeFromGifts() {
    showScreen(5);
}

function showFinalMessage() {
    document.getElementById('screen-5').classList.add('hidden');
    const s4 = document.getElementById('screen-4');
    s4.classList.remove('hidden');
    s4.style.opacity = "0"; 
    
    document.getElementById("finalText").innerText = "Happy Birthday my Sona 💖";
    document.getElementById("signature").innerText = "— Your Golu 🎁";

    setTimeout(() => {
        s4.style.opacity = "1"; 
    }, 50);
}

/* =========================
   NO BUTTON — INFINITE SLIDE ONLY
========================= */
const noBtn = document.getElementById("noBtn");
let isSliding = false;
let curX = 20;
let curY = 0;

noBtn.addEventListener("click", () => {
  if (isSliding) return;
  slideButton();
});

function slideButton() {
  isSliding = true;
  const dx = Math.random() * 600 - 300; 
  const dy = Math.random() * 400 - 200;

  curX = Math.max(-300, Math.min(curX + dx, 300));
  curY = Math.max(-200, Math.min(curY + dy, 200));

  noBtn.style.transform = `translate(${curX}%, ${curY}px)`;

  setTimeout(() => {
    isSliding = false;
  }, 250);
}

/* =========================
   GIFTS
========================= */
function handleGift(index) {
  openGift(index + 1);
  if (unlockedGift === index + 1 && unlockedGift < 3) {
    unlockedGift++;
    unlockGift(unlockedGift);
  }
}

function unlockGift(n) {
  const gift = document.getElementById(`gift-${n}`);
  gift.classList.remove("locked");
  gift.onclick = () => handleGift(n - 1);
  gift.querySelector(".gift-icon").innerText = ["💌","📷","🎵"][n - 1];
  gift.querySelector("span").innerText = `Gift ${n}`;
}

function openGift(id) {
  showScreen(3);
  const content = document.getElementById("gift-content");

  if (id === 1) {
    page = 0;
    renderLetter();
  }

  /* --- GIFT 2: YOUR PHOTOS (Mixed Ratios) --- */
  if (id === 2) {
    content.innerHTML = `
      <h2>📸 Our Memories 📸</h2>
      <div class="scroll-hint">Scroll down for more ↓</div>
      
      <div class="collage-container">
        <div class="collage-grid">
          
          <img src="https://i.ibb.co/HD6D8V9g/KAPI-260129115508948.jpg" class="collage-img">
          
          <img src="https://i.ibb.co/20nCck7W/KAPI-260123050847039.jpg" class="collage-img">
          
          <img src="https://i.ibb.co/tdVtgv3/KAPI-260201095509580.jpg" class="collage-img">
          
          <img src="https://i.ibb.co/XxcKRVcv/IMG-20260129-125646.jpg" class="collage-img">
          
          <img src="https://i.ibb.co/yBPp8HfT/IMG-20260123-135538.jpg" class="collage-img">
          
          <img src="https://i.ibb.co/0NGMrX5/1764178490103.png" class="collage-img">
          
          <img src="https://i.ibb.co/V0SmTxcG/Snapchat-1197543515.jpg" class="collage-img">

          <img src="https://i.ibb.co/p6vxwZdz/IMG-20260129-WA0022.jpg" class="collage-img">
          
        </div>
      </div>
      
      <p style="color: #c9184a; font-weight: bold;">Every moment with you is precious 💖</p>
      <button class="pag-btn" onclick="backToGifts()">Back</button>
    `;
  }

  /* --- GIFT 3: YOUTUBE MUSIC (Ei Bhalo Ei Kharap) --- */
  /* Updated: Starts at 27 seconds & Autoplays */
  if (id === 3) {
    content.innerHTML = `
      <h2>🎵 Ei Bhalo Ei Kharap 🎵</h2>
      <iframe width="100%" height="200"
        src="https://www.youtube.com/embed/FQ1XTtcXbZ8?start=27&autoplay=1"
        title="YouTube video player"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen></iframe>
      <button class="pag-btn" onclick="goToCakeFromGifts()">See the Surprise 🎂</button>
    `;
  }
}

function renderLetter() {
  const content = document.getElementById("gift-content");
  const isLast = page === letterPages.length - 1;

  content.innerHTML = `
    <h2>From My Heart (${page + 1}/${letterPages.length})</h2>
    <div class="letter-content" id="typed"></div>
    <div class="letter-pagination">
      <button class="pag-btn" onclick="changePage(-1)" ${page === 0 ? "disabled" : ""}>Prev</button>
      <button class="pag-btn" onclick="${isLast ? "backToGifts()" : "changePage(1)"}">
        ${isLast ? "Back to Gifts 💝" : "Next"}
      </button>
    </div>
  `;
  typeText(document.getElementById("typed"), letterPages[page]);
}

function changePage(d) {
  page += d;
  renderLetter();
}

function typeText(el, text) {
  if (typingTimer) clearTimeout(typingTimer);
  
  el.innerHTML = "";
  let i = 0;

  function type() {
    if (i >= text.length) return;
    const char = text.charAt(i);
    el.innerHTML += char;
    i++;
    
    let speed = 40; 
    if (char === '\n') speed = 800;
    else if (char === '।' || char === '.' || char === '!' || char === '?') speed = 400;

    typingTimer = setTimeout(type, speed);
  }
  type();
}

function spawnHeart() {
  const c = document.getElementById("hearts");
  if (c.children.length > 30) return;

  const h = document.createElement("div");
  h.className = "heart";
  h.innerText = "❤️";
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = 20 + Math.random() * 20 + "px";
  h.style.animationDuration = 3 + Math.random() * 2 + "s";

  c.appendChild(h);
  setTimeout(() => h.remove(), 5000);
}
setInterval(spawnHeart, 1000);

/* =========================
   CAKE LOGIC (Simple Blow Out)
========================= */
const flame = document.getElementById('flame');
const smoke = document.getElementById('smoke');
const hint = document.getElementById('cakeHint');

flame.addEventListener('click', () => {
    if (flame.classList.contains('out')) return;

    flame.classList.add('out');
    smoke.classList.add('active');
    hint.classList.add('hide');

    setTimeout(() => {
        const s5 = document.getElementById('screen-5');
        s5.style.transition = "opacity 1s ease";
        s5.style.opacity = "0";
        setTimeout(() => { showFinalMessage(); }, 1000); 
    }, 2000);
});