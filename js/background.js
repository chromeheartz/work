const images = ["bg_01.jpg", "bg_02.jpg", "bg_03.jpg"];
const chosenImage = images[Math.floor(Math.random() * images.length)];
document.body.style.background = `url(http://taeutaro.com/images/${chosenImage})no-repeat 50% / cover`;
