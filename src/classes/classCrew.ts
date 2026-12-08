import { pirates } from '../data/dataBasePirates.js';
import Pirate from './classPirate.js';
import Captain from './CaptainAbilities.js';

export default class Crew {
  private _name: string;
  private _ship: string;
  private _captain: Captain;
  private _hasRecruitment: boolean = false;
  private _img: string;
  public members: Array<Pirate>;
  constructor(name: string, ship: string, image: string, members?: Pirate[]) {
    this._name = name;
    this._ship = ship;
    this._img = image;
    this.members =
      members ??
      Object.values(pirates).filter((pirate) => pirate.crew === this._name);
    const cap = this.members.find((pirate) => pirate.IsCaptain == true);
    if (!cap) {
      throw new Error(`Crew ${this._name} has no captain!`);
    }
    this._captain = new Captain(cap, this);
  }
  get name(): string {
    return this._name;
  }
  get captain(): Captain {
    return this._captain;
  }
  get HasRecruitment(): boolean {
    return this._hasRecruitment;
  }
  set HasRecruitment(value: boolean) {
    this._hasRecruitment = value;
  }
  set captain(pirate: Pirate) {
    this._captain = new Captain(pirate, this);
  }
  async insertDetailedInfo() {
    const fileName = this.name.toLowerCase().replace(/\s+/g, '');
    const response = await fetch(`./src/data/crews/${fileName}.json`);

    if (!response.ok) {
      throw new Error(`Could not find data for ${this.name}`);
    }
    const data = await response.json();

    const h2 = document.querySelectorAll('.Overview h2');
    const crewImage =
      document.querySelector<HTMLImageElement>('.crew__photo img');
    if (!crewImage) throw new Error();

    const applyButton = document.getElementById('applyButton');
    if (!applyButton) throw new Error();
    const h4Elements = document.querySelectorAll('.Overview h4');
    crewImage.src = this._img;
    h2[0].textContent = `${this._name}`;
    h4Elements[0].textContent = `Captain:${this.captain.pirate.name}`;
    h4Elements[1].textContent = `Ship:${this._ship}`;
    h4Elements[2].textContent = `Total Bounty:${this.showTotalBounty()}$`;
    h4Elements[3].textContent = `Goal:${data.goal}`;
    if (this.HasRecruitment == true) {
      h4Elements[4].textContent = `Recruitment:Open`;
      applyButton.classList.remove('noApply');
      applyButton.innerText = 'Apply!';
    } else {
      h4Elements[4].textContent = `Recruitment:Closed`;
      applyButton.classList.add('noApply');
      applyButton.innerText = "Can't apply!";
    }
    h4Elements[5].innerHTML = `Description:<br>${data.description}`;

    this.displayMembers();

    const achievements = document.querySelector('.achievements');
    if (!achievements) throw Error('efwfwef');

    achievements.innerHTML = `<h2>Achievements</h2>
<ul>
${data.achievements.map((achievement: string) => `<li>${achievement}</li>`).join('')}
</ul>`;

    const battles = document.querySelector('.battles');
    if (!battles) throw Error('efwfwef');

    battles.innerHTML = `<h2>Battles</h2>
    <ul>
    ${data.battles.map((battle: string) => `<li>${battle}</li>`).join('')}
    
    </ul>`;
  }

  displayMembers() {
    const crewMembersBox = document.querySelector('.Crew__members__box');

    if (crewMembersBox) {
      crewMembersBox.innerHTML = '';

      this.members.forEach((member) => {
        const div = document.createElement('div');
        div.className = 'Crew__member';

        div.innerHTML = ` <div class="member__info"><img src="${member.img}" alt="">
    <h3>${member.name}</h3></div>
    <h4>${member.description}</h4>`;
        crewMembersBox.appendChild(div);
      });
    }
  }
  showTotalBounty(): number {
    let totbounty: number = 0;
    this.members.forEach((member) => (totbounty += member.bounty));
    return totbounty;
  }
}
