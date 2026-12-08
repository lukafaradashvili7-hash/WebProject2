declare global {
  interface Window {
    crews: typeof crews;
    pirates: typeof pirates;
  }
} //konsolshi kodebis gasashvebad

import { initializePirateDropdown } from './components/pirateDropDown.js';
import { initializeLeaderboard } from './components/pirateLeaderboardInitialization.js';
import { setupCrewCards } from './components/crewDetailsAsideDisplay.js';
import { crews } from './data/crews/databaseCrews.js';
import { pirates } from './data/dataBasePirates.js';

initializeLeaderboard();
initializePirateDropdown();
setupCrewCards();

window.crews = crews;
window.pirates = pirates;

crews.strawhatpirates.captain.changeRecruitmentStatus(true);
crews.redhairpirates.captain.changeRecruitmentStatus(true);

console.log(
  Object.values(pirates).find((pirate) => pirate.name == 'Roronoa Zoro')
);

crews.strawhatpirates.captain.kickMember(
  Object.values(pirates).find((pirate) => pirate.name == 'Sanji')!
);
console.log(crews.strawhatpirates);

crews.redhairpirates.captain.assignNewCaptain(
  Object.values(pirates).find((pirate) => pirate.name === 'Benn Beckman')!
);
crews.redhairpirates.captain.assignNewCaptain(
  Object.values(pirates).find((pirate) => pirate.name === 'Shanks')!
);
