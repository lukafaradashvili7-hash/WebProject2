import { increaseBounty } from '../components/increaseBounty.js';
import { pirates } from '../data/dataBasePirates.js';
import * as leaderboard from '../components/pirateLeaderboardInitialization.js';
jest.spyOn(leaderboard, 'initializeLeaderboard').mockImplementation(() => {});

test('Properly increases bounty of pirate', () => {
  const pirate = Object.entries(pirates).find(
    ([, pirate]) => pirate.name == 'Shanks'
  );
  const key = pirate?.[0];
  const initialBounty = pirate?.[1].bounty;
  increaseBounty(key as keyof typeof pirates, 999);
  expect(Number(initialBounty) + 999).toEqual(pirate?.[1].bounty);
});

test('Throws Error if number is negative', () => {
  const pirate = Object.entries(pirates).find(
    ([, pirate]) => pirate.name == 'Shanks'
  );
  const key = pirate?.[0];
  const initialBounty = pirate?.[1].bounty;
  increaseBounty(key as keyof typeof pirates, -1);
  expect(initialBounty).toBe(pirate?.[1].bounty);
});
