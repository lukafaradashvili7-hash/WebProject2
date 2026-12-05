import { pirates } from './dataBasePirates.js';

let Top10Pirate;

Top10Pirate = Object.values(pirates)
  .sort((a, b) => b.bounty - a.bounty)
  .slice(0, 10);

let updateLeaderboard = function () {
  let leaderboardDIV = document.querySelectorAll('.pirate');
  for (let i = 0; i < 10; i++) {
    leaderboardDIV[i].querySelector('h3').innerHTML = Top10Pirate[i].name;
    leaderboardDIV[i].querySelector('img').src = Top10Pirate[i].img;
  }
};
updateLeaderboard();

let increaseBounty = function (name, number) {
  pirates[name].bounty += number;

  if (Top10Pirate.includes(pirates[name])) {
    Top10Pirate.sort((a, b) => b.bounty - a.bounty);
  } else {
    Top10Pirate = Object.values(pirates)
      .sort((a, b) => b.bounty - a.bounty)
      .slice(0, 10);
  }
  updateLeaderboard();
};

const pirateOptionPool = document.querySelector('.pirateOptionPool');
const displayedPirate = document.getElementById('displayedPirate');

let currentPirate = null;
Object.entries(pirates).forEach(([key, pirate]) => {
  let option = document.createElement('div');

  option.classList.add('pirateOption');

  option.innerHTML = `<img src="${pirate.img}"> <span>${pirate.name}`;

  option.addEventListener('click', () => {
    currentPirate = key;

    displayedPirate.querySelector('img').src = pirate.img;
    displayedPirate.querySelector('span').textContent = pirate.name;

    pirateOptionPool.classList.add('hidden');
  });

  pirateOptionPool.appendChild(option);
});
displayedPirate.addEventListener('click', () => {
  pirateOptionPool.classList.toggle('hidden');
});

document.getElementById('increaseBounty').addEventListener('click', () => {
  let amount = Number(document.getElementById('bountysize').value);
  if (!currentPirate || amount <= 0) {
    console.error('Invalid data');
    return;
  }
  increaseBounty(currentPirate, amount);
});
