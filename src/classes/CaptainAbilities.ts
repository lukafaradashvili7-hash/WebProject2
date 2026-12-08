import Pirate from './classPirate.js';
import Crew from './classCrew.js';

interface CaptainAbilities {
  recruitMember(pirate: Pirate): void;
  kickMember(pirate: Pirate): void;
  joinWar(): void;
  assignNewCaptain(pirate: Pirate): void;
  changeRecruitmentStatus(value: boolean): void;
}

export default class Captain implements CaptainAbilities {
  private _pirate: Pirate;
  private _crew: Crew;

  constructor(pirate: Pirate, crew: Crew) {
    this._pirate = pirate;
    this._crew = crew;
  }

  recruitMember(pirate: Pirate): void {
    if (this._crew.HasRecruitment == false) {
      throw new Error('Recruitment is Closed!');
    }
    if (pirate.crew != '') throw new Error('Pirate already has Crew');
    if (this._crew.members.includes(pirate)) {
      throw new Error('Pirate is already a member of this crew!');
    }
    pirate.crew = this._crew.name;
    this._crew.members.push(pirate);
    this._crew.displayMembers();
  }
  kickMember(pirate: Pirate): void {
    if (!this._crew.members.includes(pirate)) {
      throw new Error('Pirate is not a member of this crew!');
    }
    if (this._pirate === pirate) return;

    pirate.crew = '';
    const index = this._crew.members.indexOf(pirate);
    console.log(index);
    console.log(this._crew.members.length);
    console.log(this._crew.members.includes(pirate));
    this._crew.members.splice(index, 1);
    this._crew.displayMembers();
  }
  joinWar(): void {
    //appends crew name in war sides list
  }
  assignNewCaptain(pirate: Pirate): void {
    if (!this._crew.members.includes(pirate)) {
      throw new Error('Pirate is not a member of this crew!');
    }
    if (this._pirate === pirate) return;

    this._pirate.IsCaptain = false;
    pirate.IsCaptain = true;
    this._pirate = pirate;
    this._crew.insertDetailedInfo();
  }
  changeRecruitmentStatus(value: boolean): void {
    this._crew.HasRecruitment = value;
    this._crew.insertDetailedInfo();
  }
  get pirate(): Pirate {
    return this._pirate;
  }
  get crew(): Crew {
    return this._crew;
  }
}
