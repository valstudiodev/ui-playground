"use strict"

export function playground() {
  switchButton();
}

function switchButton() {
  const container = document.querySelector('.switch-container');
  const buttons = document.querySelectorAll('.switch-btn');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const index = btn.dataset.index;

      if (index === "1") {
        container.classList.add('second-active');
      } else {
        container.classList.remove('second-active');
      }

      // Оновлюємо активний стан тексту
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

