const loader = document.getElementById("loader");
const startBtn = document.getElementById("startBtn");

const engineSound = document.getElementById("engineSound");
const birthdaySong = document.getElementById("birthdaySong");

window.addEventListener("load", () => {

    setTimeout(() => {
        loader.style.display = "none";
    }, 2000);

});

startBtn.addEventListener("click", () => {

    // Play engine sound immediately
    engineSound.play();

    // Wait 3 seconds
    setTimeout(() => {

        document.getElementById("birthdayMessage").style.display = "block";

        createConfetti();

        document
            .getElementById("birthdayMessage")
            .scrollIntoView({
                behavior: "smooth"
            });

        // Play birthday song 2 seconds after message appears
        setTimeout(() => {
            birthdaySong.play();
        }, 2000);

    }, 3000);

});

function createConfetti(){

    const container =
        document.getElementById("confetti-container");

    for(let i=0;i<150;i++){

        const confetti =
            document.createElement("div");

        confetti.classList.add("confetti");

        confetti.style.left =
            Math.random()*100 + "vw";

        confetti.style.background =
            randomColor();

        confetti.style.width =
            Math.random()*10 + 5 + "px";

        confetti.style.height =
            Math.random()*10 + 5 + "px";

        confetti.style.animationDuration =
            Math.random()*3 + 2 + "s";

        container.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

function randomColor(){

    const colors = [
        "#FFD700",
        "#FF4444",
        "#00E5FF",
        "#FFFFFF",
        "#FF66CC"
    ];

    return colors[
        Math.floor(Math.random()*colors.length)
    ];
}