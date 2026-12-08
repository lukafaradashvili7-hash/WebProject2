import { pirates } from '../data/dataBasePirates.js';
import {
  initializeLeaderboard,
  topTenPirates,
  updateTopTenPirates,
} from './pirateLeaderboardInitialization.js';

export const increaseBounty = function (
  key: keyof typeof pirates,
  number: number
): void {
  if (!Number.isFinite(number) || number <= 0) {
    console.error('Invalid data for increasing bounty');
    return;
  }
  pirates[key].bounty += number;

  if (topTenPirates.includes(pirates[key])) {
    topTenPirates.sort((a, b) => b.bounty - a.bounty);
  } else {
    updateTopTenPirates();
  }
  initializeLeaderboard();
};
