const passwordInput = document.querySelector('#password');
const generateBtn = document.querySelector('#generateBtn');

const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowercase = 'abcdefghijklmnopqrstuvwxyz';
const numbers = '0123456789';
const special = '!@#$%^&*()[]{};":<>,./?|\\+_';

generateBtn.addEventListener('click', () => {
  const length = parseInt(document.querySelector('#length').value);
  let chars = '';

  if (document.querySelector('#uppercase').checked) chars += uppercase;
  if (document.querySelector('#lowercase').checked) chars += lowercase;
  if (document.querySelector('#numbers').checked) chars += numbers;
  if (document.querySelector('#special').checked) chars += special;

  if (!chars) {
    alert("Please select at least one character type!");
    return;
  }

  let password = '';
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  passwordInput.value = password;
});
