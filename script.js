const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const response = document.getElementById("response");
const buttonWrap = document.getElementById("buttonWrap");
const hearts = document.getElementById("hearts");

const TELEGRAM_BOT_TOKEN = "8798203806:AAGrhGyHhym1FJWfomcJsZM1_3O2OrMyFLI";
const TELEGRAM_CHAT_ID = "6823519973";

let dodgeCount = 0;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const randomPositionInWrap = () => {
  const wrapRect = buttonWrap.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const maxX = wrapRect.width - btnRect.width - 10;
  const maxY = wrapRect.height - btnRect.height - 10;

  return {
    x: clamp(Math.floor(Math.random() * maxX), 10, maxX),
    y: clamp(Math.floor(Math.random() * maxY), 10, maxY),
  };
};

const moveNoButton = () => {
  const { x, y } = randomPositionInWrap();
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
  noBtn.style.right = "auto";
};

const prankDodgeHandler = (event) => {
  event.preventDefault();
  event.stopPropagation();

  dodgeCount += 1;
  moveNoButton();

  response.textContent = `I will never let you go 
😈 (Dodge count: ${dodgeCount})`;
};

const createHeart = () => {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.style.left = `${Math.floor(Math.random() * 100)}%`;
  heart.style.animationDuration = `${7 + Math.random() * 5}s`;
  hearts.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 12000);
};

const sendTelegramYesNotification = async () => {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    return { ok: false, reason: "missing-config" };
  }

  const time = new Date().toLocaleString();
  const text = `She pressed YES ❤️\nTime: ${time}\nPage: ${window.location.href}`;

  const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text,
    }),
  });

  if (!response.ok) {
    return { ok: false, reason: "request-failed" };
  }

  return { ok: true };
};

setInterval(createHeart, 700);
moveNoButton();

["pointerenter", "touchstart", "click"].forEach((eventName) => {
  noBtn.addEventListener(eventName, prankDodgeHandler, { passive: false });
});

yesBtn.addEventListener("click", async () => {
  const telegramResult = await sendTelegramYesNotification();

  if (!telegramResult.ok && telegramResult.reason === "missing-config") {
    response.textContent = "Thank you for giving us another chance. I’ll protect your heart better this time. ❤️ (Telegram not configured yet)";
    return;
  }

  response.textContent = "Thank you for giving us another chance. I’ll protect your heart better this time. ❤️";
});

noBtn.addEventListener("click", () => {
  response.textContent = "No keeps running away 😅";
});
