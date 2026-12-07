import { initializePirateDropdown } from "./components/pirateDropDown.js";
import { initializeLeaderboard } from "./components/pirateLeaderboard.js";
import { setupCrewCards } from "./components/crewDetailsAsideDisplay.js";
import { crews } from "./data/crews/databaseCrews.js";
import { pirates } from "./data/dataBasePirates.js";

initializeLeaderboard();
initializePirateDropdown();
setupCrewCards();
console.log("ecwvrvrvw");
crews.redhairpirates.captain.changeRecruitmentStatus(true);

crews.redhairpirates.captain.recruitMember(Object.values(pirates).find((pirate=>pirate.name=="Roronoa Zoro"))!)
console.log(Object.values(pirates).find((pirate=>pirate.name=="Roronoa Zoro")))
crews.redhairpirates.captain.kickMember(Object.values(pirates).find((pirate=>pirate.name=="Yasopp"))!)
crews.redhairpirates.captain.recruitMember(Object.values(pirates).find((pirate=>pirate.name=="Yasopp"))!)