export default class Pirate {
  private _name: string;
  private _bounty:number;
  private _crew:string;
  private _description:string;
  private _img:string;


  constructor(name:string, bounty:number|null, crew:string, description:string, img:string) {
    this._name = name;
    this._bounty = bounty??0;
    this._crew = crew;
    this._description = description;
    this._img = img;
  }

  get name(): string {
    return this._name;
  }

  get bounty(): number {
    return this._bounty;
  }

  get crew(): string {
    return this._crew;
  }

  get description(): string {
    return this._description;
  }

  get img(): string {
    return this._img;
  }
  set bounty(value: number) {
    if (value < 0) {
        throw new Error("Bounty cannot be negative");
    }
    this._bounty = value;
}
}
