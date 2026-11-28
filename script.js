 // EmailJS Configuration
const EMAILJS_PUBLIC_KEY = "JdFDz6JARhlHQZt0v";
const EMAILJS_SERVICE_ID = "service_17wswvp";
const EMAILJS_TEMPLATE_ID = "template_y0ufwh9";
const RECIPIENT_EMAIL = "laynge433@gmail.com";

// EmailJS SDK ကို script.js မှ တိုက်ရိုက် load လုပ်ပြီး initialize လုပ်ခြင်း
(function loadAndInitEmailJS() {
    if (window.emailjs) {
        window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
        return;
    }

    const sdkScript = document.createElement("script");
    sdkScript.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    sdkScript.async = true;
    sdkScript.onload = function() {
        if (window.emailjs) {
            window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
        }
    };
    document.head.appendChild(sdkScript);
})();

// Login စစ်ဆေးခြင်း
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const usernameInput = document.getElementById('username').value.trim();
    const passwordInput = document.getElementById('password').value.trim();
    const hintBox = document.getElementById('hint-box');
    const errorMsg = document.getElementById('error-msg');

    const correctUsername = "Dolphin";
    const correctPassword = "291126";

    if (usernameInput !== correctUsername) {
        hintBox.classList.remove('hidden');
        errorMsg.textContent = "Username မှားယွင်းနေပါသည်။ အပေါ်က Hint လေးကို ကြည့်ပါနော်!";
        return;
    }

    if (passwordInput !== correctPassword) {
        hintBox.classList.add('hidden');
        errorMsg.textContent = "Username မှန်ပါတယ်။ Password ပြန်စစ်ကြည့်ပါဦး!";
        return;
    }

    errorMsg.textContent = "";
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('main-content').classList.remove('hidden');
});

// Page 3 ခုကြား ကူးပြောင်းခြင်း
function showPage(pageName) {
    const pages = document.querySelectorAll('.theme-page');
    pages.forEach(page => page.classList.remove('active'));

    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => btn.classList.remove('active'));

    document.getElementById('page-' + pageName).classList.add('active');

    if (pageName === 'starwars') navBtns[0].classList.add('active');
    if (pageName === 'frozen') navBtns[1].classList.add('active');
    if (pageName === 'daisy') navBtns[2].classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// EmailJS အသုံးပြုပြီး laynge433@gmail.com သို့ တိုက်ရိုက်စာပို့ခြင်း
function sendDirectEmail() {
    const messageInput = document.getElementById('reply-message');
    const messageText = messageInput.value.trim();
    const statusNote = document.getElementById('mail-status');
    const sendBtn = document.getElementById('send-btn');

    if (messageText === "") {
        statusNote.style.color = "#d32f2f";
        statusNote.textContent = "ကျေးဇူးပြု၍ စာတစ်ခုခု အရင်ရေးပေးပါဦးနော် ❄️";
        return;
    }

    if (!window.emailjs) {
        statusNote.style.color = "#d32f2f";
        statusNote.textContent = "EmailJS ချိတ်ဆက်နေဆဲ ဖြစ်ပါသည်။ ခဏနေမှ ထပ်နှိပ်ပါ။";
        return;
    }

    sendBtn.disabled = true;
    sendBtn.textContent = "ပို့နေပါသည်... ⏳";
    statusNote.style.color = "#0277bd";
    statusNote.textContent = "ခဏစောင့်ပေးပါ...";

    const templateParams = {
        to_email: RECIPIENT_EMAIL,
        subject: "New Birthday Website Reply ❄️🎂",
        message: messageText
    };

  window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
        .then(() => {
            statusNote.style.color = "#00695c";
            statusNote.textContent = "စာပို့ပြီးပါပြီ! ကျေးဇူးတင်ပါတယ် ✨❄️";
            messageInput.value = "";
        })
        .catch((error) => {
            console.error("EmailJS Error:", error);
            const reason = (error && (error.text || error.message)) ? (error.text || error.message) : "Unknown error";
            statusNote.style.color = "#d32f2f";
            statusNote.textContent = "စာပို့မရပါ (" + reason + ")။";
        })
        .finally(() => {
            sendBtn.disabled = false;
            sendBtn.textContent = "Send Reply ❄️";
        });
}
