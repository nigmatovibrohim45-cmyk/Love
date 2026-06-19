const btnYes = document.getElementById('btn-yes');
const btnMaybe = document.getElementById('btn-maybe');
const btnNo = document.getElementById('btn-no');
const catImg = document.getElementById('cat-img');
const question = document.getElementById('question');

const noCatGifs = [
    "https://xabar.uz/static/crop/1/2/736_736_95_1216828337.jpg",
    "https://xabar.uz/static/crop/1/2/736_736_95_1216828337.jpg"
];

// "Yes" (Ha) tugmasi bosilganda boshqa sahifaga o'tish
btnYes.addEventListener('click', () => {
    window.location.href = 'yutuq.html';
});

// "Bilmadim" va "Yo'q" tugmalari bosilganda mushukcha chiqishi
const handleNoBntClick = () => {
    const randomGif = noCatGifs[Math.floor(Math.random() * noCatGifs.length)];
    catImg.src = randomGif;
    question.innerHTML = "Bunaqa javob bo'lishi mumkin emas! 😁";
};

btnMaybe.addEventListener('click', handleNoBntClick);
btnNo.addEventListener('click', handleNoBntClick);