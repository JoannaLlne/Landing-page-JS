const left = document.querySelector('.left');
const right = document.querySelector('.right');
const container = document.querySelector('.container');

// HOVER PARTIE GAUCHE
left.addEventListener('mouseenter', () =>
  container.classList.add('hover-left')
);
left.addEventListener('mouseleave', () =>
  container.classList.remove('hover-left')
);

// HOVER PARTIE DROITE
right.addEventListener('mouseenter', () =>
  container.classList.add('hover-right')
);
right.addEventListener('mouseleave', () =>
  container.classList.remove('hover-right')
);
