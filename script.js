"use strict";

/* ---------------- Illustrations (inline SVG) ---------------- */
var ICONS = {
  strawberry:
    '<svg viewBox="0 0 100 100" aria-hidden="true">' +
    '<path d="M50 92C34 78 21 63 21 45c0-13 13-21 29-21s29 8 29 21c0 18-13 33-29 47Z" fill="#f43f5e" stroke="#b91c3f" stroke-width="3.5" stroke-linejoin="round"/>' +
    '<ellipse cx="35" cy="44" rx="6" ry="11" fill="#fff" opacity="0.35" transform="rotate(-14 35 44)"/>' +
    '<g fill="#ffe4e6"><ellipse cx="38" cy="56" rx="2.4" ry="3.6"/><ellipse cx="52" cy="52" rx="2.4" ry="3.6"/><ellipse cx="65" cy="58" rx="2.4" ry="3.6"/><ellipse cx="45" cy="70" rx="2.4" ry="3.6"/><ellipse cx="59" cy="72" rx="2.4" ry="3.6"/><ellipse cx="51" cy="83" rx="2.2" ry="3.2"/></g>' +
    '<path d="M50 30C44 17 32 11 20 14c6 11 18 17 30 16Z" fill="#34b36b" stroke="#1e7d47" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M50 30c6-13 18-19 30-16-6 11-18 17-30 16Z" fill="#34b36b" stroke="#1e7d47" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M50 30c-3-10 1-19 9-24 3 9 0 19-9 24Z" fill="#4cc983" stroke="#1e7d47" stroke-width="3" stroke-linejoin="round"/>' +
    "</svg>",
  sponge:
    '<svg viewBox="0 0 100 100" aria-hidden="true">' +
    '<path d="M16 34v34c0 9 15 15 34 15s34-6 34-15V34c0 8-15 13-34 13S16 42 16 34Z" fill="#f5b942" stroke="#c47b12" stroke-width="3.5" stroke-linejoin="round"/>' +
    '<path d="M16 52c10 6 24 8 34 8s24-2 34-8v9c-10 6-24 8-34 8s-24-2-34-8Z" fill="#fff7e8"/>' +
    '<ellipse cx="50" cy="34" rx="34" ry="13" fill="#fde3a1" stroke="#c47b12" stroke-width="3.5"/>' +
    '<ellipse cx="50" cy="34" rx="24" ry="8" fill="#fef0c8"/>' +
    '<g fill="#e8a33d"><circle cx="36" cy="32" r="2.2"/><circle cx="55" cy="38" r="2.2"/><circle cx="65" cy="30" r="2"/><circle cx="46" cy="28" r="1.8"/></g>' +
    "</svg>",
  cream:
    '<svg viewBox="0 0 100 100" aria-hidden="true">' +
    '<path d="M24 82c-10-4-12-17-3-24-5-10 3-20 14-20-3-9 4-17 13-16-1-8 6-14 13-11-4 6-3 12 2 17 10 2 15 12 10 20 9 6 7 19-3 23 6 7-2 14-12 13H38c-8 1-16-1-14-2Z" fill="#fffdf8" stroke="#f2a7c3" stroke-width="3.5" stroke-linejoin="round"/>' +
    '<path d="M32 66c8 5 20 6 30 2M40 47c7 4 16 4 23 0" fill="none" stroke="#f6c3d4" stroke-width="3.5" stroke-linecap="round"/>' +
    '<path d="M50 84c-6-5-8-8-8-11 0-3 4-5 8-1 4-4 8-2 8 1 0 3-2 6-8 11Z" fill="#f9a8c0"/>' +
    "</svg>",
  chocolate:
    '<svg viewBox="0 0 100 100" aria-hidden="true">' +
    '<g transform="rotate(-11 50 50)">' +
    '<rect x="25" y="14" width="50" height="72" rx="9" fill="#7c3f21" stroke="#4a2410" stroke-width="3.5"/>' +
    '<g fill="#96613a" stroke="#4a2410" stroke-width="2.5">' +
    '<rect x="32" y="21" width="16" height="17" rx="4"/><rect x="52" y="21" width="16" height="17" rx="4"/>' +
    '<rect x="32" y="42" width="16" height="17" rx="4"/><rect x="52" y="42" width="16" height="17" rx="4"/>' +
    '<rect x="32" y="63" width="16" height="16" rx="4"/><rect x="52" y="63" width="16" height="16" rx="4"/></g>' +
    '<rect x="35" y="24" width="10" height="5" rx="2.5" fill="#c08a5c" opacity="0.8"/>' +
    "</g></svg>",
  cookie:
    '<svg viewBox="0 0 100 100" aria-hidden="true">' +
    '<circle cx="50" cy="51" r="36" fill="#eab26c" stroke="#b7792f" stroke-width="3.5"/>' +
    '<circle cx="50" cy="51" r="28" fill="none" stroke="#d99a45" stroke-width="2.5" stroke-dasharray="3 6" stroke-linecap="round"/>' +
    '<g fill="#6b3410"><circle cx="37" cy="38" r="5"/><circle cx="60" cy="33" r="4.4"/><circle cx="68" cy="54" r="5.2"/><circle cx="47" cy="56" r="4.6"/><circle cx="34" cy="64" r="4.2"/><circle cx="57" cy="71" r="4.6"/></g>' +
    '<ellipse cx="36" cy="30" rx="9" ry="5" fill="#fff" opacity="0.3" transform="rotate(-24 36 30)"/>' +
    "</svg>",
  cake:
    '<svg viewBox="0 0 100 100" aria-hidden="true">' +
    '<ellipse cx="50" cy="86" rx="38" ry="7" fill="#f6c3d4"/>' +
    '<rect x="23" y="42" width="54" height="40" rx="7" fill="#fff7ea" stroke="#e87a9c" stroke-width="3.5"/>' +
    '<path d="M23 58h54v8H23Z" fill="#fda4af"/><path d="M23 72h54v10H23Z" fill="#fcd9a0"/>' +
    '<path d="M23 49c0-5 4-7 9-7h36c5 0 9 2 9 7 0 6-7 6-9 2-2 6-9 6-11 1-3 6-10 5-12 0-3 6-10 5-12 0-2 5-10 4-10-3Z" fill="#ffffff"/>' +
    '<path d="M50 40c-8-6-11-11-11-16 0-5 5-8 11-8s11 3 11 8c0 5-3 10-11 16Z" fill="#f43f5e" stroke="#b91c3f" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M50 18c-4-6-10-8-15-7 3 6 9 9 15 7Zm0 0c4-6 10-8 15-7-3 6-9 9-15 7Z" fill="#34b36b" stroke="#1e7d47" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<g fill="#ffe4e6"><ellipse cx="45" cy="27" rx="1.8" ry="2.6"/><ellipse cx="55" cy="27" rx="1.8" ry="2.6"/><ellipse cx="50" cy="33" rx="1.8" ry="2.6"/></g>' +
    "</svg>"
};
var LABELS = {
  strawberry: "いちご", sponge: "スポンジ", cream: "クリーム",
  chocolate: "チョコ", cookie: "クッキー", cake: "ケーキ"
};
var GOOD = ["strawberry", "sponge", "cream"];
var BAD = ["chocolate", "cookie"];
var GAME_SECONDS = 60;

document.querySelectorAll("[data-icon]").forEach(function (el) {
  el.innerHTML = ICONS[el.getAttribute("data-icon")] || "";
});

/* ---------------- Elements ---------------- */
var board = document.getElementById("board");
var itemsLayer = document.getElementById("items");
var fxLayer = document.getElementById("fx");
var toastEl = document.getElementById("toast");
var comboEl = document.getElementById("combo");
var timeValue = document.getElementById("timeValue");
var timerBar = document.getElementById("timerBar");
var hudTimer = document.getElementById("hudTimer");
var cakeValue = document.getElementById("cakeValue");
var hudCakes = document.getElementById("hudCakes");
var strikeDots = document.getElementById("strikeDots");
var shelf = document.getElementById("shelf");
var pauseBtn = document.getElementById("pauseBtn");
var soundBtn = document.getElementById("soundBtn");
var startOverlay = document.getElementById("startOverlay");
var pauseOverlay = document.getElementById("pauseOverlay");
var endOverlay = document.getElementById("endOverlay");
var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------- State ---------------- */
var state = "idle"; // idle | playing | paused | ended
var items = [];
var inventory = { strawberry: 0, sponge: 0, cream: 0 };
var cakes = 0, cakesMade = 0, cakesLost = 0;
var strikes = 0, combo = 0, bestCombo = 0;
var goodTaps = 0, badTaps = 0, collectedTotal = 0;
var sessionBest = null;
var endAt = 0, remainingMs = GAME_SECONDS * 1000;
var spawnAcc = 0, lastFrame = 0, lastWholeSec = GAME_SECONDS;
var toastTimer = null;
var soundOn = true;

/* ---------------- Sound (synthesized, no files) ---------------- */
var audioCtx = null;
function ensureAudio() {
  if (!soundOn) return null;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  } catch (e) { return null; }
}
function tone(freq, dur, type, vol, delay) {
  var ctx = ensureAudio(); if (!ctx) return;
  var t = ctx.currentTime + (delay || 0);
  var osc = ctx.createOscillator(), gain = ctx.createGain();
  osc.type = type || "sine"; osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(vol || 0.12, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(gain); gain.connect(ctx.destination);
  osc.start(t); osc.stop(t + dur + 0.02);
}
function sfxGood() { tone(660 + Math.min(combo, 12) * 40, 0.12, "sine", 0.11); tone(990 + Math.min(combo, 12) * 40, 0.14, "sine", 0.07, 0.05); }
function sfxBad() { tone(170, 0.22, "sawtooth", 0.07); tone(130, 0.26, "sawtooth", 0.06, 0.07); }
function sfxCake() { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.22, "triangle", 0.13, i * 0.09); }); }
function sfxLose() { [392, 330, 262].forEach(function (f, i) { tone(f, 0.24, "triangle", 0.11, i * 0.12); }); }
function sfxTick() { tone(880, 0.07, "square", 0.045); }
function sfxEnd() { [784, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.3, "triangle", 0.12, i * 0.14); }); }

/* ---------------- HUD updates ---------------- */
function updateTray() {
  GOOD.forEach(function (type) {
    var slot = document.querySelector('[data-slot="' + type + '"]');
    slot.classList.toggle("filled", inventory[type] > 0);
    slot.classList.toggle("has-count", inventory[type] > 0);
    slot.querySelector(".count").textContent = inventory[type];
  });
}
function updateCakes(pulse) {
  cakeValue.textContent = cakes;
  if (pulse && !reducedMotion) {
    hudCakes.classList.remove("pulse");
    void hudCakes.offsetWidth;
    hudCakes.classList.add("pulse");
  }
  shelf.innerHTML = "";
  if (cakes === 0) {
    var empty = document.createElement("span");
    empty.className = "empty";
    empty.textContent = "まだケーキはないよ";
    shelf.appendChild(empty);
    return;
  }
  var shown = Math.min(cakes, 13);
  for (var i = 0; i < shown; i++) {
    var mini = document.createElement("span");
    mini.className = "mini";
    mini.innerHTML = ICONS.cake;
    shelf.appendChild(mini);
  }
  if (cakes > shown) {
    var more = document.createElement("span");
    more.className = "more";
    more.textContent = "+" + (cakes - shown);
    shelf.appendChild(more);
  }
}
function updateStrikes() {
  var dots = strikeDots.children;
  for (var i = 0; i < dots.length; i++) dots[i].classList.toggle("on", i < strikes);
  strikeDots.setAttribute("aria-label", "おじゃまタップ " + strikes + "回");
}
function updateCombo() {
  if (combo >= 3) {
    comboEl.textContent = combo + " コンボ！";
    comboEl.classList.add("show");
  } else {
    comboEl.classList.remove("show");
  }
}
function updateTimer() {
  var sec = Math.max(0, Math.ceil(remainingMs / 1000));
  timeValue.textContent = sec;
  timerBar.style.transform = "scaleX(" + Math.max(0, remainingMs / (GAME_SECONDS * 1000)) + ")";
  hudTimer.classList.toggle("urgent", state === "playing" && sec <= 10);
}
function showToast(text, kind) {
  toastEl.textContent = text;
  toastEl.className = "toast show" + (kind ? " " + kind : "");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toastEl.className = "toast"; }, 1500);
}

/* ---------------- Effects ---------------- */
function burst(x, y, colors) {
  if (reducedMotion) return;
  for (var i = 0; i < 12; i++) {
    var p = document.createElement("span");
    p.className = "particle";
    p.style.background = colors[i % colors.length];
    p.style.left = x + "px"; p.style.top = y + "px";
    fxLayer.appendChild(p);
    var angle = (Math.PI * 2 * i) / 12 + Math.random() * 0.5;
    var dist = 42 + Math.random() * 46;
    p.animate(
      [
        { transform: "translate(-50%,-50%) rotate(0deg)", opacity: 1 },
        { transform: "translate(" + (Math.cos(angle) * dist - 4) + "px," + (Math.sin(angle) * dist + 26) + "px) rotate(" + (Math.random() * 260 - 130) + "deg)", opacity: 0 }
      ],
      { duration: 560 + Math.random() * 240, easing: "cubic-bezier(.17,.67,.35,1)" }
    ).onfinish = (function (el) { return function () { el.remove(); }; })(p);
  }
}
function floatLabel(x, y, text, bad) {
  var el = document.createElement("span");
  el.className = "float-label" + (bad ? " bad" : "");
  el.textContent = text;
  el.style.left = x + "px"; el.style.top = y + "px";
  fxLayer.appendChild(el);
  el.animate(
    [
      { transform: "translate(-50%,-50%) scale(0.7)", opacity: 0 },
      { transform: "translate(-50%,-90%) scale(1.15)", opacity: 1, offset: 0.3 },
      { transform: "translate(-50%,-170%) scale(1)", opacity: 0 }
    ],
    { duration: 720, easing: "ease-out" }
  ).onfinish = function () { el.remove(); };
}
function flyToTray(item) {
  if (reducedMotion) return;
  var slot = document.querySelector('[data-slot="' + item.type + '"] .icon');
  if (!slot) return;
  var from = item.el.getBoundingClientRect();
  var to = slot.getBoundingClientRect();
  var clone = document.createElement("div");
  clone.className = "fly-clone";
  clone.innerHTML = ICONS[item.type];
  clone.style.left = from.left + "px";
  clone.style.top = from.top + "px";
  clone.style.width = "58px"; clone.style.height = "58px";
  document.body.appendChild(clone);
  var dx = to.left + to.width / 2 - (from.left + 29);
  var dy = to.top + to.height / 2 - (from.top + 29);
  clone.animate(
    [
      { transform: "translate(0,0) scale(1)", opacity: 1 },
      { transform: "translate(" + dx + "px," + dy + "px) scale(0.45)", opacity: 0.85 }
    ],
    { duration: 380, easing: "cubic-bezier(.3,.7,.4,1)" }
  ).onfinish = function () { clone.remove(); };
}

/* ---------------- Spawning ---------------- */
function pickType() {
  if (Math.random() < 0.27) return BAD[Math.floor(Math.random() * BAD.length)];
  // Bias toward whichever good ingredient is scarcest, so sets complete.
  var maxCount = Math.max(inventory.strawberry, inventory.sponge, inventory.cream);
  var weights = GOOD.map(function (t) { return 1 + (maxCount - inventory[t]) * 1.6; });
  var total = weights.reduce(function (a, b) { return a + b; }, 0);
  var r = Math.random() * total;
  for (var i = 0; i < GOOD.length; i++) {
    r -= weights[i];
    if (r <= 0) return GOOD[i];
  }
  return GOOD[0];
}
function spawnItem() {
  if (items.length >= 15) return;
  var type = pickType();
  var el = document.createElement("button");
  el.type = "button";
  el.className = "item";
  el.setAttribute("aria-label", LABELS[type] + "をタップ");
  el.innerHTML = '<span class="icon">' + ICONS[type] + '</span><span class="tag">' + LABELS[type] + "</span>";
  itemsLayer.appendChild(el);
  var boardW = board.clientWidth, boardH = board.clientHeight;
  var w = el.offsetWidth || 76;
  var progress = 1 - remainingMs / (GAME_SECONDS * 1000);
  var item = {
    el: el, type: type, dead: false,
    x: 6 + Math.random() * Math.max(10, boardW - w - 12),
    y: -96,
    vy: boardH * (0.30 + Math.random() * 0.13 + progress * 0.15),
    swayAmp: reducedMotion ? 0 : 6 + Math.random() * 9,
    swayPhase: Math.random() * Math.PI * 2,
    swaySpeed: 1.4 + Math.random() * 1.4,
    rotAmp: reducedMotion ? 0 : 5 + Math.random() * 7,
    age: 0
  };
  el.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    collect(item);
  });
  el.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); collect(item); }
  });
  items.push(item);
  renderItem(item);
}
function renderItem(item) {
  var sway = Math.sin(item.age * item.swaySpeed + item.swayPhase) * item.swayAmp;
  var rot = Math.sin(item.age * item.swaySpeed * 0.8 + item.swayPhase) * item.rotAmp;
  item.el.style.transform =
    "translate3d(" + (item.x + sway) + "px," + item.y + "px,0) rotate(" + rot + "deg)";
}
function removeItem(item) {
  item.dead = true;
  item.el.remove();
  items = items.filter(function (i) { return i !== item; });
}

/* ---------------- Collecting ---------------- */
function collect(item) {
  if (state !== "playing" || item.dead) return;
  var cx = item.x + 38, cy = item.y + 34;

  if (GOOD.indexOf(item.type) !== -1) {
    goodTaps++; collectedTotal++;
    combo++; bestCombo = Math.max(bestCombo, combo);
    inventory[item.type]++;
    flyToTray(item);
    burst(cx, cy, ["#f43f5e", "#f9a8c0", "#fcd34d", "#fff"]);
    floatLabel(cx, cy, "+1", false);
    removeItem(item);
    updateCombo();

    var completed = 0;
    while (inventory.strawberry > 0 && inventory.sponge > 0 && inventory.cream > 0) {
      inventory.strawberry--; inventory.sponge--; inventory.cream--;
      cakes++; cakesMade++; completed++;
    }
    updateTray();
    if (completed > 0) {
      updateCakes(true);
      sfxCake();
      showToast("ショートケーキ完成！ " + cakes + "個目", "good");
      burst(board.clientWidth / 2, board.clientHeight - 70, ["#f43f5e", "#f9a8c0", "#fcd34d", "#7dd3a8", "#fff"]);
      if (navigator.vibrate) navigator.vibrate(35);
    } else {
      sfxGood();
    }
  } else {
    badTaps++;
    combo = 0; updateCombo();
    strikes++;
    item.el.classList.add("bad-hit");
    floatLabel(cx, cy, "×", true);
    var deadItem = item;
    deadItem.dead = true;
    setTimeout(function () { removeItem(deadItem); }, 230);
    sfxBad();
    if (!reducedMotion) {
      board.classList.remove("shake", "flash-bad");
      void board.offsetWidth;
      board.classList.add("shake", "flash-bad");
    }
    if (navigator.vibrate) navigator.vibrate([45, 40, 45]);

    if (strikes >= 2) {
      strikes = 0;
      if (cakes > 0) {
        cakes--; cakesLost++;
        updateCakes(false);
        sfxLose();
        showToast("おじゃま2回！ケーキが1個消えた…", "bad");
      } else {
        showToast("おじゃま2回！まだケーキがないのでセーフ", "bad");
      }
    } else {
      showToast(LABELS[item.type] + "はおじゃま！あと1回でケーキが消える", "bad");
    }
    updateStrikes();
  }
}

/* ---------------- Game flow ---------------- */
function resetGame() {
  items.slice().forEach(removeItem);
  fxLayer.innerHTML = "";
  inventory = { strawberry: 0, sponge: 0, cream: 0 };
  cakes = 0; cakesMade = 0; cakesLost = 0;
  strikes = 0; combo = 0; bestCombo = 0;
  goodTaps = 0; badTaps = 0; collectedTotal = 0;
  remainingMs = GAME_SECONDS * 1000;
  spawnAcc = 0; lastWholeSec = GAME_SECONDS;
  updateTray(); updateCakes(false); updateStrikes(); updateCombo(); updateTimer();
  toastEl.className = "toast";
}
function startGame() {
  ensureAudio();
  resetGame();
  startOverlay.hidden = true;
  endOverlay.hidden = true;
  pauseOverlay.hidden = true;
  state = "playing";
  endAt = performance.now() + remainingMs;
  pauseBtn.disabled = false;
  pauseBtn.textContent = "一時停止";
  spawnItem(); spawnItem();
  showToast("素材をタップして集めよう！", "good");
}
function pauseGame() {
  if (state !== "playing") return;
  state = "paused";
  remainingMs = Math.max(0, endAt - performance.now());
  document.getElementById("pauseTime").textContent = Math.ceil(remainingMs / 1000);
  document.getElementById("pauseCakes").textContent = cakes;
  pauseOverlay.hidden = false;
  pauseBtn.textContent = "再開";
}
function resumeGame() {
  if (state !== "paused") return;
  ensureAudio();
  state = "playing";
  endAt = performance.now() + remainingMs;
  pauseOverlay.hidden = true;
  pauseBtn.textContent = "一時停止";
}
function endGame() {
  state = "ended";
  remainingMs = 0;
  updateTimer();
  items.slice().forEach(removeItem);
  pauseBtn.disabled = true;
  sfxEnd();
  if (cakes > 0) {
    burst(board.clientWidth / 2, board.clientHeight / 2 - 40, ["#f43f5e", "#f9a8c0", "#fcd34d", "#7dd3a8", "#fff"]);
    burst(board.clientWidth / 4, board.clientHeight / 2, ["#f43f5e", "#fcd34d", "#fff"]);
    burst((board.clientWidth * 3) / 4, board.clientHeight / 2, ["#f9a8c0", "#7dd3a8", "#fff"]);
  }
  var message;
  if (cakes >= 14) message = "パティシエ級の腕前！お店が開けちゃう！";
  else if (cakes >= 10) message = "すごい！ショーケースがいっぱい！";
  else if (cakes >= 7) message = "いい感じ！お客さんが喜んでるよ。";
  else if (cakes >= 4) message = "おいしそうなケーキができたね。";
  else if (cakes >= 1) message = "最初のケーキ完成！次はもっと作れるはず。";
  else message = "次は3種類そろえてみよう！";
  document.getElementById("resultCakes").textContent = cakes;
  document.getElementById("resultMessage").textContent = message;
  document.getElementById("statMade").textContent = cakesMade + " 個";
  document.getElementById("statLost").textContent = cakesLost + " 個";
  document.getElementById("statCollected").textContent = collectedTotal + " 個";
  var taps = goodTaps + badTaps;
  document.getElementById("statAccuracy").textContent =
    taps > 0 ? Math.round((goodTaps / taps) * 100) + "%" : "—";
  var isBest = sessionBest === null || cakes > sessionBest;
  if (isBest) sessionBest = cakes;
  document.getElementById("bestLine").textContent =
    (isBest && cakes > 0 ? "自己ベスト更新！　" : "") +
    "このセッションのベスト：" + sessionBest + " 個" +
    (bestCombo >= 5 ? "　／　最大 " + bestCombo + " コンボ" : "");
  setTimeout(function () { endOverlay.hidden = false; }, reducedMotion ? 0 : 650);
}

/* ---------------- Main loop ---------------- */
function loop() {
  requestAnimationFrame(loop);
  var now = performance.now();
  var dt = Math.min(0.05, (now - lastFrame) / 1000 || 0);
  lastFrame = now;
  if (state !== "playing") return;

  remainingMs = endAt - now;
  if (remainingMs <= 0) { endGame(); return; }
  updateTimer();
  var wholeSec = Math.ceil(remainingMs / 1000);
  if (wholeSec !== lastWholeSec) {
    lastWholeSec = wholeSec;
    if (wholeSec <= 5) sfxTick();
  }

  var progress = 1 - remainingMs / (GAME_SECONDS * 1000);
  var interval = (700 - progress * 270) / 1000;
  if (remainingMs < 10000) interval *= 0.9;
  spawnAcc += dt;
  while (spawnAcc >= interval) {
    spawnAcc -= interval;
    spawnItem();
  }

  var boardH = board.clientHeight;
  items.slice().forEach(function (item) {
    if (item.dead) return;
    item.age += dt;
    item.y += item.vy * dt;
    if (item.y > boardH - 30) { removeItem(item); return; }
    renderItem(item);
  });
}
requestAnimationFrame(loop);

/* ---------------- Controls ---------------- */
document.getElementById("startBtn").addEventListener("click", startGame);
document.getElementById("retryBtn").addEventListener("click", startGame);
document.getElementById("resumeBtn").addEventListener("click", resumeGame);
pauseBtn.addEventListener("click", function () {
  if (state === "playing") pauseGame();
  else if (state === "paused") resumeGame();
});
soundBtn.addEventListener("click", function () {
  soundOn = !soundOn;
  soundBtn.textContent = soundOn ? "音 ON" : "音 OFF";
  soundBtn.setAttribute("aria-pressed", String(soundOn));
  if (soundOn) ensureAudio();
});
document.addEventListener("visibilitychange", function () {
  if (document.hidden && state === "playing") pauseGame();
});
board.addEventListener("contextmenu", function (e) { e.preventDefault(); });

resetGame();
