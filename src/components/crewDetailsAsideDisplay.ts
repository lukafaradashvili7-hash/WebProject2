import {crews} from "../data/crews/databaseCrews.js" 

export let setupCrewCards= function(){
let crewCards=document.querySelectorAll(".Crew__leaderboard");
const asideArrow=document.querySelector(".aside__appear__arrow ");
const crewDisplay=document.querySelector('.Crew__display');
const expandedDetails=document.querySelector<HTMLElement>('.expanded__details');
if(!crewDisplay||!expandedDetails)throw new Error();

let currentCrew:string=""
crewCards.forEach(
    card=>{card.addEventListener
        ("click",()=>
          
            {
               currentCrew=card.querySelector("h3")?.textContent??"";
              asideArrow?.classList.add("active");
              expandedDetails.style.display = 'block';
              const displayedCrew=Object.values(crews).find(crew => crew.name==currentCrew);
              displayedCrew?.insertDetailedInfo();
         }
                )})

             
          asideArrow?.addEventListener('click', () => {
    if(currentCrew == "")
    crewDisplay.innerHTML =
      ' Click on desired Crew!';

    if (
      !asideArrow.classList.contains('active')
    ) {
      expandedDetails.style.display = 'block';
      asideArrow.classList.add('active');
    } else {
      expandedDetails.style.display = 'none';
      document
        asideArrow
        .classList.remove('active');
    }
  });}