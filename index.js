const Button = document.getElementById("generate-button");

let colorArray = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];

function generateramdomnumber() {
  let outcome = Math.floor(Math.random() * colorArray.length);
  return outcome;
}

Button.addEventListener("click", generateColors);
function generateColors() {
  let hexcodes1 = "#";
  let hexcodes2 = "#";
  let hexcodes3 = "#";
  let hexcodes4 = "#";
  let hexcodes5 = "#";
  let hexcodes6 = "#";

  for (let i = 0; i < 6; i++) {
    hexcodes1 += colorArray[generateramdomnumber()];
    hexcodes2 += colorArray[generateramdomnumber()];
    hexcodes3 += colorArray[generateramdomnumber()];
    hexcodes4 += colorArray[generateramdomnumber()];
    hexcodes5 += colorArray[generateramdomnumber()];
    hexcodes6 += colorArray[generateramdomnumber()];
  }
  colorBoxes.style.backgroundColor = hexcodes1;
  colorBoxes2.style.backgroundColor = hexcodes2;
  colorBoxes3.style.backgroundColor = hexcodes3;
  colorBoxes4.style.backgroundColor = hexcodes4;
  colorBoxes5.style.backgroundColor = hexcodes5;
  colorBoxes6.style.backgroundColor = hexcodes6;

  hexcode1.textContent = hexcodes1;
  hexcode2.textContent = hexcodes2;
  hexcode3.textContent = hexcodes3;
  hexcode4.textContent = hexcodes4;
  hexcode5.textContent = hexcodes5;
  hexcode6.textContent = hexcodes6;
}

const colorBoxes = document.getElementById("first-colorbox");
const colorBoxes2 = document.getElementById("second-colorbox");
const colorBoxes3 = document.getElementById("third-colorbox");
const colorBoxes4 = document.getElementById("fourth-colorbox");
const colorBoxes5 = document.getElementById("fifth-colorbox");
const colorBoxes6 = document.getElementById("sixth-colorbox");

const hexcode1 = document.getElementById("first-hexcode");
const hexcode2 = document.getElementById("second-hexcode");
const hexcode3 = document.getElementById("third-hexcode");
const hexcode4 = document.getElementById("fourth-hexcode");
const hexcode5 = document.getElementById("fifth-hexcode");
const hexcode6 = document.getElementById("sixth-hexcode");
