/*let currentCrew = '';

document.getElementById('first').addEventListener('click', () => {
  if (document.querySelector('.expanded__details').style.display == 'block') {
    if (currentCrew == 'shanks') {
      document.querySelector('.expanded__details').style.display = 'none';
      document
        .querySelector('.aside__appear__arrow')
        .classList.remove('active');
      currentCrew = '';
    } else {
      fetch('Top Crews/Red_hair_info.html')
        .then((response) => response.text())
        .then((data) => {
          document.querySelector('.Crew__display').innerHTML = data;
          currentCrew = 'shanks';
        });
    }
  } else {
    fetch('Top Crews/Red_hair_info.html')
      .then((response) => response.text())
      .then((data) => {
        document.querySelector('.Crew__display').innerHTML = data;
        currentCrew = 'shanks';
        document.querySelector('.expanded__details').style.display = 'block';
        document.querySelector('.aside__appear__arrow').classList.add('active');
      });
  }
});

document.getElementById('second').addEventListener('click', () => {
  if (document.querySelector('.expanded__details').style.display == 'block') {
    if (currentCrew == 'luffy') {
      document.querySelector('.expanded__details').style.display = 'none';
      document
        .querySelector('.aside__appear__arrow')
        .classList.remove('active');
      currentCrew = '';
    } else {
      fetch('Top Crews/strawhats_crew_info.html')
        .then((response) => response.text())
        .then((data) => {
          document.querySelector('.Crew__display').innerHTML = data;
          currentCrew = 'luffy';
        });
    }
  } else {
    fetch('Top Crews/strawhats_crew_info.html')
      .then((response) => response.text())
      .then((data) => {
        document.querySelector('.Crew__display').innerHTML = data;
        currentCrew = 'luffy';
        document.querySelector('.expanded__details').style.display = 'block';
        document.querySelector('.aside__appear__arrow').classList.add('active');
      });
  }
});

document.getElementById('third').addEventListener('click', () => {
  if (document.querySelector('.expanded__details').style.display == 'block') {
    if (currentCrew == 'blackbeard') {
      document.querySelector('.expanded__details').style.display = 'none';
      document
        .querySelector('.aside__appear__arrow')
        .classList.remove('active');
      currentCrew = '';
    } else {
      document.querySelector('.Crew__display').innerHTML = 'Not avaliable yet!';
      currentCrew = 'blackbeard';
    }
  } else {
    document.querySelector('.Crew__display').innerHTML = 'Not avaliable yet!';
    currentCrew = 'blackbeard';
    document.querySelector('.expanded__details').style.display = 'block';
    document.querySelector('.aside__appear__arrow').classList.add('active');
  }
});
document.getElementById('fourth').addEventListener('click', () => {
  if (document.querySelector('.expanded__details').style.display == 'block') {
    if (currentCrew == 'cross') {
      document.querySelector('.expanded__details').style.display = 'none';
      document
        .querySelector('.aside__appear__arrow')
        .classList.remove('active');
      currentCrew = '';
    } else {
      document.querySelector('.Crew__display').innerHTML = 'Not avaliable yet!';
      currentCrew = 'cross';
    }
  } else {
    document.querySelector('.Crew__display').innerHTML = 'Not avaliable yet!';
    currentCrew = 'cross';
    document.querySelector('.expanded__details').style.display = 'block';
    document.querySelector('.aside__appear__arrow').classList.add('active');
  }
});

document
  .querySelector('.aside__appear__arrow')
  .addEventListener('click', () => {
    currentCrew = '';
    document.querySelector('.Crew__display').innerHTML =
      ' Click on desired Crew!';

    if (
      !document
        .querySelector('.aside__appear__arrow')
        .classList.contains('active')
    ) {
      document.querySelector('.expanded__details').style.display = 'block';
      document.querySelector('.aside__appear__arrow').classList.add('active');
    } else {
      document.querySelector('.expanded__details').style.display = 'none';
      document
        .querySelector('.aside__appear__arrow')
        .classList.remove('active');
    }
  });
*/