document.getElementById('Pirate_switch').addEventListener('click', () => {
  if (!document.querySelector('.Pirates').classList.contains('active')) {
    document.querySelector('.Pirates').style.display = 'flex';
    document.querySelector('.Crews').style.display = 'none';
    document.getElementById('Crew_switch').classList.remove('active');
    document.getElementById('Pirate_switch').classList.add('active');
    document.querySelector('.ranking__aside').style.display = 'none';
    document.querySelector('.bounty-form').style.display = 'flex';
  }
});
document.getElementById('Crew_switch').addEventListener('click', () => {
  if (!document.querySelector('.Crews').classList.contains('active')) {
    document.querySelector('.Crews').style.display = 'flex';
    document.querySelector('.Pirates').style.display = 'none';
    document.getElementById('Crew_switch').classList.add('active');
    document.getElementById('Pirate_switch').classList.remove('active');
    document.querySelector('.ranking__aside').style.display = 'block';
    document.querySelector('.bounty-form').style.display = 'none';
  }
  console.log('paw');
});
