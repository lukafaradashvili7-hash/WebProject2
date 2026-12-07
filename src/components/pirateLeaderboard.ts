import { pirates } from '../data/dataBasePirates.js';
import Pirate from '../classPirate.js';

let topTenPirates:Array <Pirate>=[] ;

topTenPirates = Object.values(pirates)
  .sort((a, b) => b.bounty - a.bounty)
  .slice(0, 10);

export let initializeLeaderboard = function ():void {
  let leaderboardDIV = document.querySelectorAll('.pirate');
  for (let i = 0; i < 10; i++) {
    const heading=    leaderboardDIV[i].querySelector('h3');
    const image= leaderboardDIV[i].querySelector('img')
    if(heading&&image){
    heading.innerHTML = topTenPirates[i].name;
    image.src = topTenPirates[i].img;
  }}
};
export let increaseBounty = function (key:keyof typeof pirates, number:number):void {
  pirates[key].bounty += number;

  if (topTenPirates.includes(pirates[key])) {
    topTenPirates.sort((a, b) => b.bounty - a.bounty);
  } else {
    topTenPirates = Object.values(pirates)
      .sort((a, b) => b.bounty - a.bounty)
      .slice(0, 10);
  }
  initializeLeaderboard();
};
