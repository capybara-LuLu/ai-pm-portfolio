const seasonButtons = Array.from(document.querySelectorAll('[data-season]'));
const coverPrints = Array.from(document.querySelectorAll('[data-poster]'));

function selectSeason(index) {
  const positions = ['center', 'right', 'left'];
  const selected = seasonButtons[index];
  document.getElementById('cover-name').textContent = selected.textContent;

  seasonButtons.forEach((button, buttonIndex) => {
    button.setAttribute('aria-pressed', String(buttonIndex === index));
    const print = coverPrints.find(item => item.dataset.poster === button.dataset.season);
    const offset = (buttonIndex - index + seasonButtons.length) % seasonButtons.length;
    print.dataset.position = positions[offset];
  });
}

seasonButtons.forEach((button, index) => {
  button.addEventListener('click', () => selectSeason(index));
});
for (const print of coverPrints) {
  print.addEventListener('click', () => {
    window.openPortfolioProject('season', 'season-' + print.dataset.poster);
  });
}
for (const link of document.querySelectorAll('[data-case]')) {
  link.addEventListener('click', () => window.openPortfolioProject(link.dataset.case));
}
