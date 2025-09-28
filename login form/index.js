import SuccessReg from './alfabet/success-reg.js';

const form = document.querySelector('#form');
const nameInput = document.querySelector('#name');

const successReg = new SuccessReg();

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  successReg.showPopup();
  await successReg.writeName(name);
});
