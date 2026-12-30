// Opens and closes the phone menu on the digital garden pages, which don't load Bootstrap's JavaScript.
document.querySelector('.navbar-toggler').addEventListener('click', event => {
  const isOpen = document.getElementById('navbarSupportedContent').classList.toggle('show');
  event.currentTarget.setAttribute('aria-expanded', isOpen);
});
