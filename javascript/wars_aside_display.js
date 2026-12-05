let currentwar = '';

function display(name, filename) {
  if (currentwar == name) {
    document.querySelector('.war__aside').innerHTML =
      '<h3 id="clue">Click on battle for more</h3>';
    currentwar = '';
  } else {
    fetch(filename)
      .then((response) => response.text())
      .then((data) => {
        document.querySelector('.war__aside').innerHTML = data;
        currentwar = name;
      });
  }
}

document.querySelector('.war7').addEventListener('click', () => {
  display('Alabasta', 'wars_info/Alabasta.html');
});
document.querySelector('.war1').addEventListener('click', () => {
  display('onigashima', 'wars_info/onigashima.html');
});

document
  .querySelectorAll('.war__slot:not(.war1):not(.war7)')
  .forEach((element) => {
    element.addEventListener('click', () => {
      if (currentwar != 'non') {
        document.querySelector('.war__aside').innerHTML =
          '<h2 id="clue2">NOT AVALIABLE YET :(</h2>';
        currentwar = 'non';
      } else {
        document.querySelector('.war__aside').innerHTML =
          '<h3 id="clue">Click on battle for more</h3>';
        currentwar = '';
      }
    });
  });

document.querySelector('.war__aside__btn').addEventListener('click', () => {
  if (document.querySelector('.war__aside').style.display != 'flex') {
    document.querySelector('.war__aside').style.display = 'flex';
    document.querySelector('.war__aside__btn').innerHTML = 'Less ⯇';
  } else {
    document.querySelector('.war__aside').style.display = 'none';
    document.querySelector('.war__aside__btn').innerHTML = 'More➤';
  }
});
