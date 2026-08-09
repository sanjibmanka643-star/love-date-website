const yesButton = document.getElementById("yesButton");
const noButton =document.getElementById("noButton");

yesButton.addEventListener("click", function(){

    document.getElementById("loveMessage").style.display = "block";

    const surprise = document.getElementById("surpriseScreen");

    surprise.style.display = "flex";
    setTimeout(function(){

        surprise.style.opacity = "1";

    },100);

    setTimeout(function () {
        surprise.style.opacity = "0";

        setTimeout(function(){

            surprise.style.display = "none";

        },1000);
    }, 3000);

    yesButton.style.display = "none";

    noButton.style.display = "none";

        createConfetti();

        createFireworks();

        for (let i = 0; i < 30; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = "💖";
        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = "-30px";
        heart.style.fontSize = Math.random() * 20 + 20 + "px";
        heart.style.zIndex = "9999";
        heart.style.pointerEvents = "none";

        document.body.appendChild(heart);

        const fallTime = Math.random() * 2 + 3;

        heart.animate(
            [
                { transform: "translateY(0) rotate(0deg)", opacity: 1 },
                { transform: "translateY(110vh) rotate(360deg)", opacity: 0 }
            ],
            {
                duration: fallTime * 1000,
                easing: "linear"
            }
        );

        setTimeout(function () {
            heart.remove();
        }, fallTime * 1000);
    }

    let text = "Dear, ASMI BABY💗You just made me the happiest person.I can't wait to spend beautiful moments with you.💗💗💗"

    let i = 0;


    function typing(){

        if(i < text.length){

            document.getElementById("typingText").innerHTML += text.charAt(i);

            i++;
            
            setTimeout(typing, 60);

        }
    }

    document.getElementById("letterContent").style.display = "none";
    typing();

});


noButton.addEventListener("mouseover", function(){

    noButton.style.position = "absolute";

    noButton.style.left = Math.random() * 300 + "px";

    noButton.style.top = Math.random() * 300 + "px";

});

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "💗";

    heart.style.left = Math.random() * 100 + "vw";
    
    heart.style.animationDuration = Math.random() * 3 + 3 + "s";

    document.body.appendChild(heart);


    setTimeout(function(){

        heart.remove();

    },5000);

}

setInterval(createHeart,300);

const envelope = document.getElementById("envelope");

envelope.addEventListener("click", function(){

    envelope.style.transform = "scale(1.2)";

    setTimeout(function(){

    document.getElementById("letterContent").style.display = "block";

    envelope.style.display = "none";

    },300);

});

const musicButton = document.getElementById("musicButton");
const loveMusic = document.getElementById("loveMusic");


musicButton.addEventListener("click", function(){

    if(loveMusic.paused){

        loveMusic.play();

        musicButton.innerHTML = "⏸️ Pause Music";

    } else {

        loveMusic.pause();

        musicButton.innerHTML = "🎵 Play Music";

    }
})

document.addEventListener("click", function(event){

    if(event.target.classList.contains("dateButton")){

        document.getElementById("selectDate").innerHTML = 
        "💖I can't wait! Our first date will be: " + event.target.innerHTML + " 💖";

    }

})

const confirmDate = document.getElementById("confirmDate");

confirmDate.addEventListener("click", function () {

    const chosenDate = document.getElementById("datePicker")["value"];

    if (chosenDate === "") {

        alert("Please choose a date 💖");

        return;

    }

    document.getElementById("finalDate").innerHTML = 
    "🌹 Our Special Date Is: " + chosenDate + " 🌹";

        createConfetti();

        document.getElementById("finalLoveMessage").classList.add("show");

})

function createConfetti() {

    for (let i = 0; i < 60; i++) {

        const confetti = document.createElement("div");

        confetti.innerHTML = "🎉";
        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-30px";
        confetti.style.fontSize = Math.random() * 15 + 15 + "px";
        confetti.style.zIndex = "9999";
        confetti.style.pointerEvents = "none";

        document.body.appendChild(confetti);

        const fallTime = Math.random() * 2 + 2;

        confetti.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform: "translateY(110vh) rotate(720deg)",
                    opacity: 0
                }
            ],
            {
                duration: fallTime * 1000,
                easing: "linear"
            }
        );

        setTimeout(function () {
            confetti.remove();
        }, fallTime * 1000);
    }
}

function createFireworks() {

    for (let i = 0; i < 8; i++) {

        setTimeout(function () {

            const firework = document.createElement("div");

            firework.innerHTML = "✨";
            firework.style.position = "fixed";
            firework.style.left = Math.random() * 90 + 5 + "vw";
            firework.style.top = Math.random() * 50 + 10 + "vh";
            firework.style.fontSize = "40px";
            firework.style.zIndex = "9999";
            firework.style.pointerEvents = "none";

            document.body.appendChild(firework);

            firework.animate(
                [
                    {
                        transform: "scale(0)",
                        opacity: 0
                    },
                    {
                        transform: "scale(2)",
                        opacity: 1
                    },
                    {
                        transform: "scale(0)",
                        opacity: 0
                    }
                ],
                {
                    duration: 1000,
                    easing: "ease-out"
                }
            );

            setTimeout(function () {
                firework.remove();
            }, 1000);

        }, i * 300);
    }
}

function openPhoto(photo) {

    const viewer = document.getElementById("photoViewer");
    const image = document.getElementById("viewerImage");

    image.src = photo.src;

    viewer.style.display = "flex";
}


document.getElementById("closeViewer").onclick = function() {

    document.getElementById("photoViewer").style.display = "none";

};