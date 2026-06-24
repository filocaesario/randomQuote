const quote = [
    {
        Text: "Belajar itu investasi Terbaik",
        author: "Anonim",
        Image: "https://gmedia.playstation.com/is/image/SIEPDC/spiderman-remastered-hero-banner-desktop-01-ps5-en-29jul22?$1600px$"
    },
    {
        Text: "Jagoan neon ikiw",
        author: "ikiw",
        Image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRd47piD_dyvdDxULOxfKz9_5JqCfMBtTjbrw&s"
    },
    {
        Text: "obos kerja keras",
        author: "Ezi",
        Image: "https://png.pngtree.com/thumb_back/fh260/background/20241008/pngtree-breathtaking-panoramic-view-of-a-summer-landscape-featuring-majestic-waterfalls-charming-image_16334134.jpg"
    },
    {
        Text: "tukang pukul amaliah",
        author: "akang adit",
        Image: "https://media.suara.com/pictures/653x366/2020/07/06/71947-gambar-pemandangan.jpg"
    },
    {
        Text: "hidup santri",
        author: "kiai azam",
        Image: "https://media.wired.com/photos/5bb69ec50bba6f2d70ffcc11/3:2/w_2560%2Cc_limit/Venom_TA.jpg"
    }
];

const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const imageEl = document.getElementById("quoteImage");
const newQuoteBtn = document.getElementById("newQuote");
const copyQuoteBtn = document.getElementById("copyQuote");
const tweetQuoteBtn = document.getElementById("tweetQuote");

function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quote.length);
    return quote[randomIndex];
}

function displayQuote() {
    const { Text, author, Image } = getRandomQuote();
    quoteEl.textContent = Text;
    authorEl.textContent = author ? `- ${author}` : "";
    imageEl.src = Image;
}

function copyQuote() {
    const fullQuote = `${quoteEl.textContent} ${authorEl.textContent}`;
    navigator.clipboard.writeText(fullQuote).then(() => {
        alert("Quote Berhasil Disalin!");
    });
}

function tweetQuote() {
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${quoteEl.textContent} ${authorEl.textContent}`)}`;
    window.open(tweetUrl, "_blank");
}

newQuoteBtn.addEventListener("click", displayQuote);
copyQuoteBtn.addEventListener("click", copyQuote);
tweetQuoteBtn.addEventListener("click", tweetQuote);

displayQuote();
