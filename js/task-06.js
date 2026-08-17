const input = document.querySelector("#validation-input");

input.addEventListener("blur", () => {
  const requiredLength = Number(input.dataset.length);
  const currentLength = input.value.length;

  if (currentLength === requiredLength) {
    input.classList.add("valid");
    input.classList.remove("invalid");
  } else {
    input.classList.add("invalid");
    input.classList.remove("valid");
  }
});
