/* =========================================
   FLOATING HEARTS
========================================= */

function createHeart() {

    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.animationDuration = (5 + Math.random() * 6) + "s";

    document.querySelector(".hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);

}

setInterval(createHeart, 300);

/* =========================================
   SCROLL PROGRESS BAR
========================================= */

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar").style.width = progress + "%";

});

/* =========================================
   TYPEWRITER (LOVE LETTER)
========================================= */

const message = `You are way too special to me Chandimama, ke go rata go gaisa senuka imagine...

Every moment with you means more than words can explain.

You make life feel softer, warmer, and more beautiful just like you are.

You might feel like i don't value as much cause i've done shit i deeply regret...

I promise to never disrepect you anyhow ever again.

My sweet babyyy.

santse o gana o nthuta sekalaka but its fine hng...

And whatever may happen in the future, I want you to know this...

I love you, more than the previous day, but less than the next one.❤️`;

let i = 0;

function typeWriter() {

    const el = document.getElementById("typewriter");

    if (!el) return;

    if (i < message.length) {

        el.innerHTML += message.charAt(i);
        i++;

        setTimeout(typeWriter, 35);
    }
}

/* =========================================
   LOVE REVEAL (FINAL MESSAGE)
========================================= */

function revealLove() {

    const el = document.getElementById("loveReveal");

    if (!el) return;

    const text = "I LOVE YOU ❤️";

    let j = 0;

    function write() {

        if (j < text.length) {

            el.innerHTML += text.charAt(j);
            j++;

            setTimeout(write, 120);
        }
    }

    setTimeout(write, 2000);
}

/* =========================================
   FIREWORKS EFFECT
========================================= */

function firework() {

    const fire = document.createElement("div");

    fire.innerHTML = ["✨", "🎆", "🎇", "💖", "⭐"][Math.floor(Math.random() * 5)];

    fire.style.position = "fixed";
    fire.style.left = Math.random() * 100 + "vw";
    fire.style.top = Math.random() * 100 + "vh";
    fire.style.fontSize = "20px";
    fire.style.pointerEvents = "none";
    fire.style.animation = "heartbeat 1s linear";

    document.body.appendChild(fire);

    setTimeout(() => {
        fire.remove();
    }, 1500);

}

/* =========================================
   START WHEN PAGE LOADS
========================================= */

window.addEventListener("load", () => {

    typeWriter();
    revealLove();

    setInterval(firework, 300);

});