const input = document.querySelector("textarea");
const wordCount = document.querySelector("[data-word-count]");
const characterCount = document.querySelector("[data-character-count]");
const sentenceCount = document.querySelector("[data-sentence-count]");

function updateCounts() {
    if (!input.value) {
        resetCounts();
        return;
    }
    const wordArray = input.value.split(" ")
        .filter(word => word.length > 0);
    const resetCounts = () => {
        wordCount.textContent = "0";
        characterCount.textContent = "0";
        sentenceCount.textContent = "0";
    };
    wordCount.textContent = wordArray.length;
    characterCount.textContent = input.value.length;
    sentenceCount.textContent = input.value.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
}

input.addEventListener("input", updateCounts);