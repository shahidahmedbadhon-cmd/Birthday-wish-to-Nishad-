const step1 = document.getElementById('step1');
const step2 = document.getElementById('step2');
const step3 = document.getElementById('step3');
const step4 = document.getElementById('step4');
const step5 = document.getElementById('step5');
const fingerprintArea = document.getElementById('fingerprintArea');
const errorMsg = document.getElementById('errorMsg');
const slideshowImg = document.getElementById('slideshowImg');
const noBtn = document.getElementById('noBtn');

let pressTimer;

// Dynamic Pictures change on wish screen to make it look cute!
const cuteImages = [
    "https://media.tenor.com/j40_Hw-pLgUAAAAi/peach-and-goma-goma.gif",
    "https://media.tenor.com/Pee_7C69868AAAAi/peach-goma.gif",
    "https://media.tenor.com/v8p77vXg63kAAAAi/milk-mocha.gif"
];
let currentImgIndex = 0;

// Passcode Logic: Accepts 0902 (February 9)
function checkPasscode() {
    const code = document.getElementById('passcodeInput').value.trim();
    if (code === '0902') {
        step1.classList.add('hidden');
        step2.classList.remove('hidden');
    } else {
        errorMsg.classList.remove('hidden');
    }
}

// Fingerprint Scan Hold Logic (2 seconds)
function startPress() {
    fingerprintArea.style.transform = 'scale(0.92)';
    pressTimer = setTimeout(() => {
        step2.classList.add('hidden');
        step3.classList.remove('hidden');
        startImageSlideshow();
    }, 2000); 
}

function endPress() {
    clearTimeout(pressTimer);
    fingerprintArea.style.transform = 'scale(1)';
}

function startImageSlideshow() {
    setInterval(() => {
        currentImgIndex = (currentImgIndex + 1) % cuteImages.length;
        slideshowImg.src = cuteImages[currentImgIndex];
    }, 3000); // Changes pictures every 3 seconds for cute effects
}

function goToProposal() {
    step3.classList.add('hidden');
    step4.classList.remove('hidden');
}

// "No" button escaping algorithm! She can't click NO!
noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
});

function moveNoButton() {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 60);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 60);
    noBtn.style.position = 'fixed';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
}

function celebrate() {
    step4.classList.add('hidden');
    step5.classList.remove('hidden');
}

// Fingerprint Action Listeners
fingerprintArea.addEventListener('mousedown', startPress);
fingerprintArea.addEventListener('mouseup', endPress);
fingerprintArea.addEventListener('mouseleave', endPress);
fingerprintArea.addEventListener('touchstart', (e) => { e.preventDefault(); startPress(); });
fingerprintArea.addEventListener('touchend', endPress);

