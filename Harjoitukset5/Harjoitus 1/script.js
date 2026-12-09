const nappi = document.querySelector("#nappi");
const laskuri = document.querySelector("#laskuri");
let klikkaukset = 0;

nappi.addEventListener("click", () => {
  klikkaukset++;
  laskuri.textContent = `Klikkauksia: ${klikkaukset}`;
});

const resetNappi = document.querySelector("#resetNappi");
resetNappi.addEventListener("click", () => {
  klikkaukset = 0;
  laskuri.textContent = `Klikkauksia: ${klikkaukset}`;
});

const nappi2 = document.querySelector("#nappi2");
nappi2.addEventListener("click", () => {
  klikkaukset--;
  laskuri.textContent = `Klikkauksia: ${klikkaukset}`;
});