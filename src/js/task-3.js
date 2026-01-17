const selectInput = document.querySelector("#name-input");
const selectSpan = document.querySelector("#name-output");
selectInput.addEventListener("input", handleInput);
function handleInput(event) {
   const e = event.target.value;

   if (e.trim()) {
      selectSpan.innerHTML = e;
   }
}
