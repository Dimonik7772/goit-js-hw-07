const selectInput = document.querySelector("#name-input");
const selectSpan = document.querySelector("#name-output");

selectInput.addEventListener("input", handleInput);

function handleInput(event) {
   const value = event.target.value.trim();

   if (value) {
      selectSpan.textContent = value;
   } else {
      selectSpan.textContent = "Anonymous";
   }
}
