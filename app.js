// Array of quotes with authors
let quotes = [
  { text: "Dream big!", author: "Unknown" },
  { text: "Stay positive!", author: "Dalai Lama" },
  { text: "Work hard!", author: "Confucius" },
  { text: "Never give up!", author: "Winston Churchill" },
  {
    text: "Success is not final, failure is not fatal.",
    author: "Winston Churchill",
  },
];

const quote = document.getElementById("quote");
const author = document.getElementById("author");
const btn = document.getElementById("btn");
const copyBtn = document.getElementById("copy-btn");

setQuote(0);

btn.addEventListener("click", () => {
  let randomindex = getRandomInt(quotes.length);
  setQuote(randomindex);

  document.body.style.backgroundColor = randomColor();
});

copyBtn.addEventListener("click", () => {
  let textToCopy = `"${quote.innerText}" - ${author.innerText}`;
  navigator.clipboard.writeText(textToCopy).then(() => {
    alert("Quote copied to clipboard!");
  });
});

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function randomColor() {
  const red = Math.floor(Math.random() * 256); // 0–255
  const green = Math.floor(Math.random() * 256); // 0–255
  const blue = Math.floor(Math.random() * 256); // 0–255
  return `rgb(${red}, ${green}, ${blue})`;
}

function setQuote(index) {
  quote.style.opacity = 0;
  author.style.opacity = 0;

  setTimeout(() => {
    quote.innerText = quotes[index].text;
    author.innerText = "-" + quotes[index].author;

    quote.style.opacity = 1;
    author.style.opacity = 1;
  }, 300);
}
