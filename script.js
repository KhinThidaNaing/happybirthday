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

// Email App မဖွင့်ဘဲ laynge433@gmail.com သို့ တိုက်ရိုက်ပို့ခြင်း (FormSubmit AJAX)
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

    sendBtn.disabled = true;
    sendBtn.textContent = "ပို့နေပါသည်... ⏳";
    statusNote.style.color = "#0277bd";
    statusNote.textContent = "ခဏစောင့်ပေးပါ...";

    fetch("https://formsubmit.co/ajax/laynge433@gmail.com", {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            _subject: "New Birthday Website Reply ❄️🎂",
            Message: messageText
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success === "true" || data.success === true) {
            statusNote.style.color = "#00695c";
            statusNote.textContent = "စာပို့ပြီးပါပြီ! ကျေးဇူးတင်ပါတယ် ✨❄️";
            messageInput.value = "";
        } else {
            statusNote.style.color = "#00695c";
            statusNote.textContent = "စာပို့ပြီးပါပြီ! ✨";
            messageInput.value = "";
        }
    })
    .catch(error => {
        statusNote.style.color = "#d32f2f";
        statusNote.textContent = "အင်တာနက်လိုင်း စစ်ဆေးပြီး ပြန်စမ်းကြည့်ပါဦးနော်။";
    })
    .finally(() => {
        sendBtn.disabled = false;
        sendBtn.textContent = "Send Reply ❄️";
    });
}