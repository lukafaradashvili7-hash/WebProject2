import { increaseBounty } from './increaseBounty.js';
import { pirates } from '../data/dataBasePirates.js';
import * as leaderboard from './pirateLeaderboardInitialization.js';
jest.spyOn(leaderboard, 'initializeLeaderboard').mockImplementation(() => {});

test('Should increase bounty of pirate', () => {
  //Arrange
  const pirate = Object.entries(pirates).find(
    ([, pirate]) => pirate.name == 'Shanks'
  );
  const key = pirate?.[0];
  const initialBounty = pirate?.[1].bounty;

  //Act
  increaseBounty(key as keyof typeof pirates, 999);

  //Assert
  expect(Number(initialBounty) + 999).toEqual(pirate?.[1].bounty);
});

test('SHould throw Error if number is negative', () => {
  //Arrange
  const pirate = Object.entries(pirates).find(
    ([, pirate]) => pirate.name == 'Shanks'
  );
  const key = pirate?.[0];
  const initialBounty = pirate?.[1].bounty;

  //Act
  increaseBounty(key as keyof typeof pirates, -1);

  //Assert
  expect(initialBounty).toBe(pirate?.[1].bounty);
});
