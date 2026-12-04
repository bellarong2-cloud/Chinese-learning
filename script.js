// ========== FLIP CARD + SPEAK ==========
const flipCard = document.getElementById('flipCard');
const speakBtn = document.getElementById('speakBtn');
const frontTextEl = document.querySelector('.card-front');
let isFlipped = false;

flipCard.addEventListener('click', () => {
    isFlipped = !isFlipped;
    flipCard.classList.toggle('flipped');
});

speakBtn.addEventListener('click', () => {
    window.speechSynthesis.cancel();
    const word = frontTextEl.textContent.trim();
    const utter = new SpeechSynthesisUtterance(word);
    window.speechSynthesis.speak(utter);
});

// ========== CLICK TO GLOSS ==========
const glossDict = {
    morning: "早晨",
    walk: "散步",
    park: "公园",
    bird: "鸟",
    sing: "歌唱",
    fresh: "新鲜的",
    air: "空气",
    happy: "开心的"
};
const rawText = "Every morning I walk in the park. I hear birds sing. The fresh air makes me happy.";
const textBlock = document.getElementById("textBlock");
const glossPanel = document.getElementById("glossPanel");
let selectedWord = null;

function renderText() {
    const words = rawText.split(/(\s+)/);
    words.forEach(token => {
        if (/^\s+$/.test(token)) {
            textBlock.appendChild(document.createTextNode(token));
        } else {
            const span = document.createElement("span");
            span.className = "word";
            span.dataset.word = token.toLowerCase().replace(/[.,!?]/g, "");
            span.textContent = token;
            textBlock.appendChild(span);
        }
    });
}
renderText();

textBlock.addEventListener("click", (e) => {
    if (!e.target.classList.contains("word")) return;
    const clicked = e.target.dataset.word;
    if (selectedWord === clicked) {
        glossPanel.textContent = "Click a word to see its meaning";
        selectedWord = null;
    } else {
        glossPanel.textContent = glossDict[clicked] ?? "No gloss available";
        selectedWord = clicked;
    }
});

document.addEventListener("click", (e) => {
    if (!textBlock.contains(e.target)) {
        glossPanel.textContent = "Click a word to see its meaning";
        selectedWord = null;
    }
});