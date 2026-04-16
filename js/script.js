const body = document.body;

const fecharPopup = document.querySelector(".popup__fechar");

const botoes = document.querySelectorAll(".botao-js");

fecharPopup.addEventListener("click", () => {
  body.classList.remove("popup-aberto");
});

botoes.forEach((btn) => {
  btn.addEventListener("click", () => {
    body.classList.add("popup-aberto");
  });
});
