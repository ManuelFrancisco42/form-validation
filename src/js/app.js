const form = document.querySelector('#form');
const messages = document.querySelector('#message');
const password = document.querySelector('#password');
const password2 = document.querySelector('#password-2');

/* passWord1234? */

let isValid = false;
let passwordMatch = false;

function validateForm() {
  isValid = form.checkValidity();
  console.log(isValid);
  if (!isValid) {
    message.textContent = 'Please fill out all fields';
    message.style.color = 'red';
  } else {
    if (password.value === password2.value) {
      passwordMatch = true;

      password.style.borderColor = 'green';
      password2.style.borderColor = 'green';
    } else {
      passwordMatch = false;
      message.textContent = 'Password is not a match';
      message.style.color = 'red';

      password.style.borderColor = 'red';
      password2.style.borderColor = 'red';
      return;
    }

    if (isValid && passwordMatch) {
      message.textContent = 'Register successfully';
      message.style.color = 'green';
    }
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  validateForm();
});
