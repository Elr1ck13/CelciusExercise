const btnConvert = document.getElementById("btnConvert");
const btnToggle = document.getElementById("btnToggle");
const divResults = document.getElementById("divResults");
const inpTemp = document.getElementById("inpTemp");

const createMsg = (msg) => {
  return `<strong> ${msg}</strong>`;
};

function convertCelsius(celsius) {

  return `Grados Kelvin: ${(celsius * 9/5) + 32} <br> Grados Fahrenheit: ${celsius + 273.15}`;
}
const createErrorItem = (inputTxtid, divSignId, msg) => {
  inputTxtid.style.border = "solid thin red";
  divSignId.insertAdjacentHTML(
    "beforeend",
    createMsg(msg)
  );
};
const cleanErrorItem = (inputTxtid, divSignId) => {
  inputTxtid = "";
  if (divSignId.lastElementChild) {
    divSignId.removeChild(divSignId.lastElementChild);
  }
};
btnConvert.addEventListener("click", function (event) {
  let msg = "";
    cleanErrorItem(inpTemp,divResults)
  if (!isNaN(inpTemp.value)) {
    let result = convertCelsius(inpTemp.value);
    console.log(result);
    
    divResults.insertAdjacentHTML(
    "beforeend",
    createMsg(result)
  );

  } else {
   createErrorItem(inpTemp,divResults,"No se ingreso un número")
  }
});
