const screens = document.querySelectorAll('.screen');
const railDots = document.querySelectorAll('.rail-dot');

function show(name) {
  screens.forEach((screen) => {
    screen.classList.toggle('is-active', screen.dataset.screen === name);
  });
  railDots.forEach((dot) => {
    dot.classList.toggle('is-active', dot.dataset.go === name);
  });
}

document.addEventListener('click', (event) => {
  const target = event.target.closest('[data-go]');
  if (!target) return;
  show(target.dataset.go);
});

document.querySelectorAll('.option').forEach((option) => {
  option.addEventListener('click', () => {
    document.querySelectorAll('.option').forEach((other) => other.classList.remove('is-selected'));
    option.classList.add('is-selected');
  });
});

document.querySelectorAll('.stars button').forEach((star, index) => {
  star.addEventListener('click', () => {
    document.querySelectorAll('.stars button').forEach((other, otherIndex) => {
      other.style.color = otherIndex <= index ? '#ff7a00' : '#d7dae0';
    });
  });
});

// Deep links: index.html#options opens that screen, which also makes each
// screen easy to screenshot and share on its own.
function fromHash() {
  const name = location.hash.replace('#', '');
  if (name && document.querySelector('[data-screen="' + name + '"]')) {
    show(name);
  }
}
window.addEventListener('hashchange', fromHash);
fromHash();
