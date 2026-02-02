let noClicks = 0;
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const question = document.getElementById("question");
const form = document.getElementById("form");

noBtn.addEventListener("click", () => {
    noClicks++;

    if (noClicks === 1) {
        question.textContent = "Ben je zeker?";
    } else {
        question.textContent = "Beter zeg je Ja 😏";
    }

    let scale = 1 + noClicks * 0.4;
    yesBtn.style.transform = `scale(${scale})`;

    if (scale > 4) {
        yesBtn.style.position = "fixed";
        yesBtn.style.top = "0";
        yesBtn.style.left = "0";
        yesBtn.style.width = "100vw";
        yesBtn.style.height = "100vh";
        yesBtn.style.fontSize = "3rem";
        yesBtn.style.borderRadius = "0";
    }
});

yesBtn.addEventListener("click", () => {
    form.style.display = "block";
    document.querySelector(".buttons").style.display = "none";
    question.textContent = "Goede keuze 💘";
});
