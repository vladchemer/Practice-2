import library from './alfabet.js';  // бо вони в одній папці

export default class SuccessReg {
  constructor() {
    this.popup = document.querySelector('.pop-up');
    this.closeButton = document.querySelector('.close-button');
    this.closeBtn = document.querySelector('.close');
    this.userName = document.querySelector('.user-name');

    if (this.closeButton) this.closeButton.addEventListener('click', () => this.hidePopup());
    if (this.closeBtn) this.closeBtn.addEventListener('click', () => this.hidePopup());

    if (this.popup) {
      this.popup.addEventListener('click', (e) => {
        if (e.target === this.popup) this.hidePopup();
      });
    }

    this.hidePopup();
  }

  showPopup() {
    this.popup && this.popup.classList.remove('hidden');
  }

  hidePopup() {
    this.popup && this.popup.classList.add('hidden');
  }

  async writeName(name = '') {
    if (!this.userName) return;
    this.userName.textContent = '';
    name = String(name || '');

    if (name.length === 0) return;

    const alphabet = library.en.alphabet;
    let result = '';

    for (const target of name) {
      if (!alphabet.includes(target)) {
        result += target;
        this.userName.textContent = result;
        await this._sleep(80);
        continue;
      }

      let i = 0;
      while (true) {
        const char = alphabet[i];
        this.userName.textContent = result + char;
        if (char === target) {
          result += char;
          await this._sleep(80);
          break;
        }
        await this._sleep(35);
        i++;
        if (i >= alphabet.length) i = 0;
      }
    }
  }

  _sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
