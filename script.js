let hp = 70;
let energy = 50;
let mood = 60;

let musicStarted = false;

const quote =
document.getElementById("quote");

const quotes = [
"Hai. Aku cuma mau bilang, kamu sudah berusaha dengan baik hari ini.",
"Kalau hari ini terasa berat, tidak apa-apa. Besok masih ada.",
"Istirahat sebentar bukan berarti menyerah.",
"Aku harap ada satu hal kecil yang membuatmu tersenyum hari ini.",
"Terima kasih sudah bertahan sampai sejauh ini.",
"Tidak semua hari harus produktif untuk menjadi hari yang baik.",
"Pelan-pelan juga tetap bergerak maju.",
"Kalau capek, boleh duduk sebentar di sini.",
"Aku percaya kamu bisa melewati hari ini.",
"Jangan lupa makan dan minum ya.",
"Kadang yang kita butuhkan cuma sedikit waktu untuk bernapas.",
"Hari ini mungkin tidak sempurna, tapi kamu sudah melakukan yang kamu bisa.",
"Tidak apa-apa kalau progress-nya kecil. Tetap progress.",
"Semoga setelah mampir ke sini, mood-mu sedikit lebih baik.",
"Kamu tidak harus kuat setiap saat."
];


const mascotMessages = [
{
image:"assets/chibi.png",
text:"Selamat datang di save point 🌿"
},

{
image:"assets/dinoo.png",
text:"🦖 Energy restored."
},

{
image:"assets/music.png",
text:"🎧 Relax mode activated."
},

{
image:"assets/chill.png",
text:"+10 HP diberikan!"
}
];

function showBubble(text,image){

const bubble =
document.getElementById("bubble");

const bubbleText =
document.getElementById("bubble-text");

const bubbleMascot =
document.getElementById("bubble-mascot");

bubbleText.innerText = text;

bubbleMascot.src = image;

bubble.style.display = "flex";

setTimeout(() => {
bubble.style.display = "none";
},3000);
}

function startMusic(){

if(!musicStarted){


document
  .getElementById("bgMusic")
  .play();

musicStarted = true;


}
}

function talk(){

startMusic();

const random =
mascotMessages[
Math.floor(
Math.random() *
mascotMessages.length
)
];

showBubble(
random.text,
random.image
);
}

function randomQuote(){

const random =
quotes[
Math.floor(
Math.random() *
quotes.length
)
];

quote.innerText = random;
}

function heal(){

hp += 10;
energy += 5;
mood += 3;

if(hp > 100) hp = 100;
if(energy > 100) energy = 100;
if(mood > 100) mood = 100;

document.getElementById("hp-fill")
.style.width = hp + "%";

document.getElementById("energy-fill")
.style.width = energy + "%";

document.getElementById("mood-fill")
.style.width = mood + "%";

showBubble(
"+10 HP ✨",
"assets/chill.png"
);
}

function dailyBuff(){

energy += 15;
mood += 10;

if(energy > 100){
energy = 100;
}

if(mood > 100){
mood = 100;
}

document.getElementById("energy-fill")
.style.width = energy + "%";

document.getElementById("mood-fill")
.style.width = mood + "%";

showBubble(
"🌟 Daily Buff Activated",
"assets/music.png"
);
}
