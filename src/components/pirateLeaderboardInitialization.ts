import { pirates } from '../data/dataBasePirates.js';
import Pirate from '../classes/classPirate.js';

export let topTenPirates: Array<Pirate> = [];

export function updateTopTenPirates(): void {
  topTenPirates = Object.values(pirates)
    .sort((a, b) => b.bounty - a.bounty)
    .slice(0, 10);
}
updateTopTenPirates();
export const initializeLeaderboard = function (): void {
  const leaderboardDIV = document.querySelectorAll('.pirate');

  for (let i = 0; i < 10; i++) {
    const heading = leaderboardDIV[i].querySelector('h3');
    const image = leaderboardDIV[i].querySelector('img');

    if (heading && image) {
      heading.innerHTML = topTenPirates[i].name;
      image.src = topTenPirates[i].img;
    }
  }
};
