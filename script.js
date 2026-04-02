// ==========================================
// 🔥 FIREBASE SETUP
// ==========================================
const firebaseConfig = {
    apiKey: "AIzaSyAgVIzuxgWiYo8wKcxJnBY54SbWfeRPc2Q",
    authDomain: "team-asur-esports.firebaseapp.com",
    projectId: "team-asur-esports",
    storageBucket: "team-asur-esports.firebasestorage.app",
    messagingSenderId: "856520240398",
    appId: "1:856520240398:web:57931f5a641b0013d8bb5f"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// ==========================================
// 🚀 GENERAL INITIALIZATIONS
// ==========================================
AOS.init({ duration: 800, once: true, offset: 100 });

// Scroll Functionality & Active Menu Highlight
const header = document.querySelector('header');
const scrollTopBtn = document.getElementById('scrollTopBtn');
const scrollBar = document.getElementById('scrollBar');
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links ul li a');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) header.classList.add('scrolled'); else header.classList.remove('scrolled');
    if (window.scrollY > 500) scrollTopBtn.style.display = 'flex'; else scrollTopBtn.style.display = 'none';

    const scrollTotal = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scroll = (scrollTotal / height) * 100;
    scrollBar.style.width = scroll + '%';

    // Active Menu Logic
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= (sectionTop - 250)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active-link');
        if (item.getAttribute('href').includes(current)) {
            item.classList.add('active-link');
        }
    });
});
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Background Music Toggle
const bgmAudio = document.getElementById('bgmAudio');
const bgmToggle = document.getElementById('bgmToggle');
bgmAudio.volume = 0.4;
let isMusicPlaying = false;

bgmToggle.addEventListener('click', () => {
    if (isMusicPlaying) { bgmAudio.pause(); bgmToggle.innerHTML = '<i class="ph ph-speaker-slash"></i>'; } 
    else { bgmAudio.play().then(() => { bgmToggle.innerHTML = '<i class="ph ph-speaker-high"></i>'; }).catch(err => console.log(err)); }
    isMusicPlaying = !isMusicPlaying;
});

// Theme Toggle
const themeBtn = document.getElementById('themeToggle');
const body = document.body;
let radarChart = null;

if (localStorage.getItem('asurTheme') === 'light') {
    body.classList.add('light-theme');
    themeBtn.innerHTML = '<i class="ph ph-moon"></i> <span>Dark Theme</span>';
} else {
    themeBtn.innerHTML = '<i class="ph ph-sun"></i> <span>Light Theme</span>';
}

function applyThemeAssets(isLightMode) {
    const logoPath = 'AsurLogo.png';
    document.getElementById('favicon').href = logoPath;
    if (document.getElementById('preloader-logo')) document.getElementById('preloader-logo').src = logoPath;
    if (document.getElementById('header-logo')) document.getElementById('header-logo').src = logoPath;
    if (document.getElementById('hero-3d-logo')) document.getElementById('hero-3d-logo').src = logoPath;

    if (radarChart) {
        radarChart.options.scales.r.pointLabels.color = isLightMode ? '#0f172a' : '#f8f8f8';
        radarChart.options.scales.r.grid.color = isLightMode ? '#cbd5e1' : 'rgba(255, 0, 21, 0.2)';
        radarChart.options.scales.r.angleLines.color = isLightMode ? '#cbd5e1' : 'rgba(255, 0, 21, 0.2)';
        radarChart.update();
    }
}

themeBtn.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    const isLightMode = body.classList.contains('light-theme');
    themeBtn.innerHTML = isLightMode ? '<i class="ph ph-moon"></i> <span>Dark Theme</span>' : '<i class="ph ph-sun"></i> <span>Light Theme</span>';
    localStorage.setItem('asurTheme', isLightMode ? 'light' : 'dark');
    applyThemeAssets(isLightMode);
});
applyThemeAssets(body.classList.contains('light-theme'));

// Translations
const translations = {
    en: { navHome: "Home", navRoster: "Rosters", navMatch: "Matches", navMedia: "Highlights", navJoin: "Join Us", heroDesc: "Next-level gameplay. The future of BGMI is here.", btnRoster: "Meet The Roster", btnJoin: "Join The Org", modalBioTitle: "Operator Bio", m1Title: "Daily Practice", m1Desc: "6+ hours of intense scrims, strategy building, and map analysis.", m2Title: "The Vision", m2Desc: "Preparing to dominate upcoming BGIS and official tournaments.", m3Title: "Brotherhood", m3Desc: "We are not just a team, we are a family of dedicated gamers.", stat1: "Chicken Dinners", stat2: "Tournaments", stat3: "Total Kills", stat4: "Active Fans", labelIgn: "In-Game Name", labelId: "BGMI ID", labelKd: "Current F/D Ratio", labelFormRole: "Primary Role", labelMontage: "YouTube Montage Link", btnSubmit: "Submit Application", footerDesc: "Unleashing the Inner Demon. The future of Indian Esports." },
    hi: { navHome: "होम", navRoster: "रोस्टर", navMatch: "मैचेस", navMedia: "हाइलाइट्स", navJoin: "हमसे जुड़ें", heroDesc: "एक अलग ही लेवल का गेमप्ले। यही है BGMI का फ्यूचर।", btnRoster: "रोस्टर से मिलें", btnJoin: "ऑर्ग से जुड़ें", modalBioTitle: "ऑपरेटर की जानकारी", m1Title: "रोज का अभ्यास", m1Desc: "6+ घंटे की कड़ी प्रैक्टिस, रणनीति बनाना और मैप की जांच।", m2Title: "हमारा लक्ष्य", m2Desc: "आने वाले BGIS और आधिकारिक टूर्नामेंट्स पर कब्जा करने की तैयारी।", m3Title: "भाईचारा", m3Desc: "हम सिर्फ एक टीम नहीं, समर्पित गेमर्स का एक परिवार हैं।", stat1: "चिकन डिनर", stat2: "टूर्नामेंट", stat3: "कुल किल्स", stat4: "सक्रिय फैंस", labelIgn: "इन-गेम नाम", labelId: "BGMI आईडी", labelKd: "वर्तमान F/D अनुपात", labelFormRole: "प्राथमिक भूमिका", labelMontage: "यूट्यूब मोंटाज लिंक", btnSubmit: "एप्लिकेशन सबमिट करें", footerDesc: "अपने अंदर के दानव को जगाओ। भारतीय ईस्पोर्ट्स का भविष्य।" }
};

let currentLang = 'en';
const langBtn = document.getElementById('langBtn');

function updateTextTranslations() {
    document.querySelectorAll('[data-translate]').forEach(el => {
        const key = el.getAttribute('data-translate');
        if (translations[currentLang][key]) { el.innerText = translations[currentLang][key]; }
    });
}

langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'hi' : 'en';
    langBtn.innerHTML = currentLang === 'en' ? '<i class="ph ph-translate"></i> <span>हिंदी</span>' : '<i class="ph ph-translate"></i> <span>English</span>';
    updateTextTranslations();
    const modal = document.getElementById('playerModal');
    if (modal.classList.contains('active')) {
        const activeCardId = modal.getAttribute('data-active-id');
        if (activeCardId && playersData[activeCardId]) {
            document.getElementById('m-role').innerText = currentLang === 'en' ? playersData[activeCardId].role : playersData[activeCardId].roleHi;
            document.getElementById('m-bio').innerText = currentLang === 'en' ? playersData[activeCardId].bio : playersData[activeCardId].bioHi;
        }
    }
});

// ==========================================
// 🎮 DYNAMIC ROSTER & TOURNAMENTS
// ==========================================
let playersData = [];
const defaultPlayers = [
    { name: "Vipin", role: "In-Game Leader (IGL)", roleHi: "इन-गेम लीडर (IGL)", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=500&fm=webp&auto=format&fit=crop", guns: "🔫 M416 + S12K", bio: "The mastermind behind Team Asur's aggressive rotations. Vipin leads from the front and is known for his calm decision-making in the chaotic final zones.", bioHi: "टीम असुर की आक्रामक रणनीतियों के पीछे का मास्टरमाइंड। विपिन फ्रंट से लीड करता है और आखिरी जोन की अफरातफरी में शांत दिमाग से फैसले लेने के लिए जाना जाता है।", stats: [95, 75, 98, 85, 90], stat1Text: "K/D Ratio", stat1Val: "4.8", stat2Text: "Assaulting", stat2Val: "Max", stat2Width: "100%", socials: { ig: "#", yt: "#" } },
    { name: "ABHI999", role: "Primary Sniper", roleHi: "प्राइमरी स्नाइपर", img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=500&fm=webp&auto=format&fit=crop", guns: "🔫 AWM + M416", bio: "A ghost in the shadows. With an 85% headshot accuracy, ABHI999 can wipe out enemy squads from 300 meters away.", bioHi: "अंधेरे का भूत। 85% हेडशॉट एक्यूरेसी के साथ, अभि999 दुश्मनों को 300 मीटर दूर से ही खत्म कर सकता है।", stats: [85, 99, 88, 95, 70], stat1Text: "K/D Ratio", stat1Val: "4.2", stat2Text: "Sniper Acc.", stat2Val: "92%", stat2Width: "92%", socials: { ig: "#", yt: "#" } },
    { name: "ADIII", role: "Support / Flanker", roleHi: "सपोर्ट / फ्लैंकर", img: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=500&fm=webp&auto=format&fit=crop", guns: "🔫 AKM + DBS", bio: "The ultimate unpredictable element. ADIII excels at wide flanks, catching enemies completely off-guard.", bioHi: "सबसे अप्रत्याशित खिलाड़ी। आदि फ्लैंक करने में माहिर है, वह दुश्मनों को पूरी तरह चौंका देता है।", stats: [88, 70, 90, 82, 95], stat1Text: "K/D Ratio", stat1Val: "3.9", stat2Text: "Flank Speed", stat2Val: "90%", stat2Width: "90%", socials: { ig: "#", yt: "#" } },
    { name: "VIPBOT", role: "Entry Fragger", roleHi: "एंट्री फ्रैगर", img: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?q=80&w=500&fm=webp&auto=format&fit=crop", guns: "🔫 M416 + S12K", bio: "The first one in, the last one to fall. VipBot's reflex time is unmatched.", bioHi: "अंदर जाने वाला पहला और गिरने वाला आखिरी। VipBot के रिफ्लेक्स का कोई मुकाबला नहीं।", stats: [98, 65, 80, 80, 100], stat1Text: "K/D Ratio", stat1Val: "4.5", stat2Text: "Clutch Rate", stat2Val: "85%", stat2Width: "85%", socials: { ig: "#", yt: "#" } }
];

const defaultTournaments = [
    { statusClass: "live", statusText: "UPCOMING", title: "Upthrust Esports India Rising", desc: "Erangel | Miramar | Rondo", date: "27th March, 2026", icon: "ph-calendar-blank" },
    { statusClass: "won", statusText: "CHAMPIONS", title: "Asur Invitational Cup", desc: "Dominated the lobby with 120 points.", date: "1st Place (₹1,00,000)", icon: "ph-trophy" }
];

async function loadDynamicData() {
    try {
        const rosterSnap = await db.collection("roster").get();
        // NAYA CODE: Default players ko hamesha rakhega aur naye players uske aage jod dega
        playersData = [...defaultPlayers]; 
        
        if (!rosterSnap.empty) { 
            rosterSnap.forEach(doc => playersData.push(doc.data())); 
        }
        renderRoster();
    } catch (e) { 
        console.error("Error loading roster", e); 
        playersData = defaultPlayers; 
        renderRoster(); 
    }

    try {
        const tourneySnap = await db.collection("tournaments").get();
        let tData = [...defaultTournaments]; // Matches ke liye bhi same fix
        
        if (!tourneySnap.empty) { 
            tourneySnap.forEach(doc => tData.push(doc.data())); 
        }
        renderTournaments(tData);
    } catch (e) { 
        console.error("Error loading matches", e); 
        renderTournaments(defaultTournaments); 
    }
}function renderRoster() {
    const rosterContainer = document.getElementById('rosterGridContainer');
    rosterContainer.innerHTML = '';
    
    playersData.forEach((player, index) => {
        // NAYA: Har player card ko ab 'swiper-slide' ke andar daala gaya hai
        rosterContainer.innerHTML += `
            <div class="swiper-slide">
                <div class="player-card hover-sound-target" tabindex="0" data-id="${index}">
                    <div class="player-image" style="background-image: url('${player.img}');" role="img"></div>
                    <div class="player-info">
                        <h3>Asur <span>${player.name}</span></h3>
                        <p class="role">${player.role}</p>
                        <div class="skills-container">
                            <div class="skill-box"><div class="skill-info"><span>${player.stat1Text}</span><span>${player.stat1Val}</span></div><div class="skill-bar"><div class="skill-fill" style="--target-width: 90%;"></div></div></div>
                            <div class="skill-box"><div class="skill-info"><span>${player.stat2Text}</span><span>${player.stat2Val}</span></div><div class="skill-bar"><div class="skill-fill" style="--target-width: ${player.stat2Width};"></div></div></div>
                        </div>
                        <div class="click-hint">Click for Full Profile</div>
                    </div>
                </div>
            </div>`;
    });

    const modal = document.getElementById('playerModal');
    document.querySelectorAll('.player-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = card.getAttribute('data-id');
            const data = playersData[id];
            modal.setAttribute('data-active-id', id);

            document.getElementById('m-name').innerText = data.name;
            document.getElementById('m-role').innerText = currentLang === 'en' ? data.role : data.roleHi;
            document.getElementById('m-img').src = data.img;
            document.getElementById('m-bio').innerText = currentLang === 'en' ? data.bio : data.bioHi;
            document.getElementById('m-guns').innerText = data.guns;
            document.getElementById('m-ig').href = data.socials ? data.socials.ig : "#";
            document.getElementById('m-yt').href = data.socials ? data.socials.yt : "#";

            const ctx = document.getElementById('skillChart').getContext('2d');
            if (radarChart) radarChart.destroy();
            const isLightMode = document.body.classList.contains('light-theme');
            const finalStats = data.stats || [80, 80, 80, 80, 80];
            
            radarChart = new Chart(ctx, { type: 'radar', data: { labels: ['Aiming', 'Sniping', 'Game Sense', 'Survival', 'Aggression'], datasets: [{ data: finalStats, backgroundColor: 'rgba(255, 0, 21, 0.4)', borderColor: '#ff0015', borderWidth: 2 }] }, options: { scales: { r: { angleLines: { color: isLightMode ? '#cbd5e1' : 'rgba(255,0,21,0.2)' }, grid: { color: isLightMode ? '#cbd5e1' : 'rgba(255,0,21,0.2)' }, pointLabels: { color: isLightMode ? '#0f172a' : '#f8f8f8', font: { size: 12, weight: 'bold' } }, ticks: { display: false, min: 0, max: 100 } } }, plugins: { legend: { display: false } }, maintainAspectRatio: false } });
            modal.classList.add('active');
        });
        card.addEventListener('keydown', (e) => { if (e.key === 'Enter') card.click(); });
    });
    
    VanillaTilt.init(document.querySelectorAll(".player-card"), { max: 12, speed: 400, glare: true, "max-glare": 0.15, scale: 1.05 });

    // 🆕 NAYA: Slider (Swiper) ko chalu karne ka code
    if (window.rosterSwiper) window.rosterSwiper.destroy(true, true);
    window.rosterSwiper = new Swiper(".rosterSwiper", {
        slidesPerView: 1,
        spaceBetween: 30,
        pagination: { el: ".rosterSwiper .swiper-pagination", clickable: true },
        breakpoints: {
            640: { slidesPerView: 2 },  // Tablet par 2 cards
            900: { slidesPerView: 3 },  // Chote PC par 3 cards
            1200: { slidesPerView: 4 }  // Bade PC par 4 cards
        },
        autoplay: { delay: 2500, disableOnInteraction: false }, // Apne aap slide hoga
        grabCursor: true // Mouse cursor 'grab' icon ban jayega swipe karne ke liye
    });
}

function renderTournaments(tData) {
    const tContainer = document.getElementById('tournamentsGridContainer');
    tContainer.innerHTML = '';
    let delay = 100;
    tData.forEach(t => {
        tContainer.innerHTML += `
            <div class="mission-card hover-sound-target tourney-card" data-aos="fade-up" data-aos-delay="${delay}">
                <div class="tourney-status ${t.statusClass}">${t.statusText}</div>
                <h3>${t.title}</h3>
                <p>${t.desc}</p>
                <div class="tourney-date"><i class="ph ${t.icon}"></i> ${t.date}</div>
            </div>`;
        delay += 100;
    });
}

loadDynamicData();

// Modal logic
const modal = document.getElementById('playerModal');
const closeModal = document.getElementById('closeModal');
closeModal.addEventListener('click', () => modal.classList.remove('active'));
modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('active')) modal.classList.remove('active'); });

// Audio Hover Effect
let audioCtx;
document.addEventListener('click', function initAudio() { if (!audioCtx) { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } if (audioCtx.state === 'suspended') audioCtx.resume(); document.removeEventListener('click', initAudio); });
function playHoverSound() { if (!audioCtx) return; const osc = audioCtx.createOscillator(); const gain = audioCtx.createGain(); osc.type = 'sine'; osc.frequency.setValueAtTime(800, audioCtx.currentTime); osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.05); gain.gain.setValueAtTime(0.02, audioCtx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05); osc.connect(gain); gain.connect(audioCtx.destination); osc.start(); osc.stop(audioCtx.currentTime + 0.05); }

// Preloader Logic
const preloader = document.getElementById('preloader');
if (!sessionStorage.getItem('asurPreloaderShown')) { setTimeout(() => { preloader.style.opacity = '0'; setTimeout(() => preloader.style.display = 'none', 500); sessionStorage.setItem('asurPreloaderShown', 'true'); }, 1500); } else { preloader.style.display = 'none'; }

// Animated Counters
const counterObserver = new IntersectionObserver((entries, obs) => { entries.forEach(entry => { if (entry.isIntersecting) { const c = entry.target; const update = () => { const t = +c.getAttribute('data-target'), count = +c.innerText, inc = t / 100; if (count < t) { c.innerText = Math.ceil(count + inc); setTimeout(update, 20); } else c.innerText = t; }; update(); obs.unobserve(c); } }); }, { threshold: 0.5 });
document.querySelectorAll('.counter-val').forEach(c => counterObserver.observe(c));

// Mobile Menu
const menuBtn = document.querySelector('.menu-btn'); const navLinks = document.querySelector('.nav-links');
menuBtn.addEventListener('click', () => { menuBtn.classList.toggle('open'); navLinks.classList.toggle('active'); });
document.querySelectorAll('.nav-links li a').forEach(link => { link.addEventListener('click', () => { menuBtn.classList.remove('open'); navLinks.classList.remove('active'); }); });

const hShield = document.querySelector(".hologram-shield"); if (hShield) VanillaTilt.init(hShield);

// Custom Page Transition Logic
const cyberWipe = document.getElementById('cyberWipe');
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId.startsWith('#')) {
            e.preventDefault();
            cyberWipe.classList.remove('exit');
            cyberWipe.classList.add('active');
            setTimeout(() => {
                const targetElement = document.querySelector(targetId);
                if (targetElement) targetElement.scrollIntoView({ behavior: 'instant' });
                cyberWipe.classList.remove('active');
                cyberWipe.classList.add('exit');
            }, 400);
        }
    });
});

// Swiper Carousel
document.addEventListener('DOMContentLoaded', () => {
    const swiper = new Swiper(".montageSwiper", { spaceBetween: 30, centeredSlides: true, loop: true, pagination: { el: ".swiper-pagination", clickable: true }, autoplay: { delay: 4000, disableOnInteraction: true } });
});

// ==========================================
// 🛡️ RECRUITMENT FORM (SECURE SUBMIT)
// ==========================================
document.getElementById('recruitmentForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const bgmiIdInput = document.getElementById('bgmiId');
    const phoneInput = document.getElementById('phone');
    const emailInput = document.getElementById('email');
    const submitBtn = document.querySelector('.submit-btn');

    // Strict Validations using Regex
    const idRegex = /^\d{8,12}$/;
    const phoneRegex = /^\+?[0-9]{10,14}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!idRegex.test(bgmiIdInput.value)) { return Swal.fire('Error', 'Invalid BGMI ID (must be 8-12 digits)', 'error'); }
    if (!phoneRegex.test(phoneInput.value)) { return Swal.fire('Error', 'Invalid Phone Number', 'error'); }
    if (!emailRegex.test(emailInput.value)) { return Swal.fire('Error', 'Invalid Email Address', 'error'); }

    const originalBtnText = submitBtn.innerText;
    submitBtn.innerText = "Submitting Data...";
    submitBtn.disabled = true;

    try {
        await db.collection("applications").add({
            ign: document.getElementById('ign').value,
            bgmiId: bgmiIdInput.value,
            email: emailInput.value,
            phone: phoneInput.value,
            kdRatio: document.getElementById('kd').value,
            role: document.getElementById('role').value,
            montageLink: document.getElementById('montage').value,
            status: 'pending', // default status for Admin Panel
            timestamp: firebase.firestore.FieldValue.serverTimestamp()
        });
        
        // Beautiful SweetAlert Notification
        Swal.fire({
            title: 'Application Submitted!',
            text: 'We will review your profile and get back to you soon.',
            icon: 'success',
            background: document.body.classList.contains('light-theme') ? '#ffffff' : '#151518',
            color: document.body.classList.contains('light-theme') ? '#0f172a' : '#ffffff',
            confirmButtonColor: '#ff0015'
        });
        e.target.reset();
    } catch (error) {
        console.error("Error writing document: ", error);
        Swal.fire('Server Error', 'Please try again later.', 'error');
    } finally {
        submitBtn.innerText = originalBtnText;
        submitBtn.disabled = false;
    }
});