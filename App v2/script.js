// --- 1. Sidebar Logic ---

function toggleLeftSidebar() {
    const left = document.getElementById('left-sidebar');
    const right = document.getElementById('right-sidebar');
    
    left.classList.toggle('active');
    if(left.classList.contains('active')) {
        right.classList.remove('active');
    }
}

function toggleRightSidebar() {
    const right = document.getElementById('right-sidebar');
    const left = document.getElementById('left-sidebar');
    
    right.classList.toggle('active');
    if(right.classList.contains('active')) {
        left.classList.remove('active');
    }
}

// --- 2. Filter Logic (Bottom Nav) ---

function filterCards(category, btnElement) {
    // ခလုတ်များ၏ Active Status ကို ပြောင်းလဲခြင်း
    const buttons = document.querySelectorAll('.bottom-nav button');
    buttons.forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');

    // Card များကို Filter လုပ်ခြင်း
    const cards = document.querySelectorAll('.form-card');
    cards.forEach(card => {
        // category က 'home' ဖြစ်လျှင် အားလုံးပြမည်၊ မဟုတ်လျှင် သက်ဆိုင်ရာ data-category ကိုသာ ပြမည်
        if (category === 'home' || card.getAttribute('data-category') === category) {
            card.style.display = 'flex'; // CSS တွင် flex သုံးထားသောကြောင့်
            setTimeout(() => { card.style.opacity = '1'; }, 50);
        } else {
            card.style.display = 'none';
            card.style.opacity = '0';
        }
    });
}

// --- 3. Click Outside Logic (နေရာလွတ်နှိပ်လျှင် ပိတ်ရန်) ---

document.addEventListener('click', function(event) {
    const left = document.getElementById('left-sidebar');
    const right = document.getElementById('right-sidebar');
    const menuBtn = document.querySelector('.menu-btn');
    const statusIcon = document.querySelector('.status-icon');

    // Mobile View တွင်သာ အပြင်နှိပ်လျှင် ပိတ်မည့်စနစ်ကို အသက်သွင်းရန် (Optional)
    if (window.innerWidth <= 768) {
        if (left.classList.contains('active') && !left.contains(event.target) && !menuBtn.contains(event.target)) {
            left.classList.remove('active');
        }

        if (right.classList.contains('active') && !right.contains(event.target) && !statusIcon.contains(event.target)) {
            right.classList.remove('active');
        }
    }
});