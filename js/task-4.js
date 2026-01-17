const formEl = document.querySelector(".login-form");
formEl.addEventListener("submit", handleInput);
function handleInput(event) {
   event.preventDefault();
   const elements = event.target.elements;
   const elPassword = elements.password.value.trim();
   const elEmail = elements.email.value.trim();

   if (!elEmail || !elPassword) {
      alert("All form fields must be filled in");

      return;
   }
   if (elPassword.length < 8) {
      elements.password.style.borderColor = "red";

      alert("Password is too short, Password must be min.8 symbol");
      return;
   }
   if (!elEmail.includes(".")) {
      elements.email.style.borderColor = "red";

      alert("wrong Email");
      return;
   }

   console.log({
      email: elEmail,
      password: elPassword,
   });

   event.target.reset();
}
