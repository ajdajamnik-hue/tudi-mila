const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#navigation');
const smallScreen = window.matchMedia('(max-width: 640px)');

function setMenu(open) {
  navigation.hidden = smallScreen.matches && !open;
  menuButton.setAttribute('aria-expanded', String(!navigation.hidden));
}

document.documentElement.classList.add('js');
setMenu(false);
smallScreen.addEventListener('change', () => setMenu(false));
menuButton.addEventListener('click', () => setMenu(navigation.hidden));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && smallScreen.matches && !navigation.hidden) {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!navigation.hidden && smallScreen.matches &&
      !navigation.contains(event.target) && !menuButton.contains(event.target)) {
    if (navigation.contains(document.activeElement)) menuButton.focus();
    setMenu(false);
  }
});
