(() => {
  const slider = document.querySelector('#charge');
  const fill = document.querySelector('#battery-fill');
  const value = document.querySelector('#battery-value');
  const output = document.querySelector('#demo-output');
  const battery = document.querySelector('#battery');
  const buttons = [...document.querySelectorAll('[data-palette]')];
  const update = () => {
    const n = Math.max(0, Math.min(100, Number(slider.value) || 0));
    const label = n + '%';
    fill.style.width = label;
    value.textContent = output.textContent = label;
    battery.classList.toggle('low', n <= 15);
  };
  slider.addEventListener('input', update);
  buttons.forEach(button => button.addEventListener('click', () => {
    battery.dataset.style = button.dataset.palette;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  }));
  update();
})();
