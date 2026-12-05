document.getElementById('Overview').addEventListener('click', () => {
  document.querySelector('.Overview').style.display = 'block';
  document.querySelector('.Crew__members__box').style.display = 'none';
  document.querySelector('.BxA').style.display = 'none';
});
document.getElementById('members').addEventListener('click', () => {
  document.querySelector('.Overview').style.display = 'none';
  document.querySelector('.Crew__members__box').style.display = 'flex';
  document.querySelector('.BxA').style.display = 'none';
});
document.getElementById('battles').addEventListener('click', () => {
  document.querySelector('.Overview').style.display = 'none';
  document.querySelector('.Crew__members__box').style.display = 'none';
  document.querySelector('.BxA').style.display = 'flex';
});
