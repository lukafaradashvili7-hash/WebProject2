document.querySelector('.wrap1').addEventListener('click', () => {
  document.querySelector('.riddle').style.display = 'block';
  document.querySelector('.no__map').style.display = 'none';
});
document.querySelectorAll('.map__wrapper:not(.wrap1)').forEach((element) => {
  element.addEventListener('click', () => {
    document.querySelector('.no__map').style.display = 'block';
    document.querySelector('.riddle').style.display = 'none';
  });
});
