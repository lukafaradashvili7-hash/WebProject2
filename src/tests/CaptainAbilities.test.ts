import Captain from '../classes/CaptainAbilities.js';
import Pirate from '../classes/classPirate.js';
import Crew from '../classes/classCrew.js';

describe('Captain class', () => {
  let crew: Crew;
  let captain: Captain;

  beforeEach(() => {
    const testShanks = new Pirate(
      'Shanks',
      5338900000,
      'Red Hair Pirates',
      'One of the Four Emperors. A powerful Haki user and former member of the Roger Pirates.',
      'imgs/shanks.jpg',
      true
    );
    crew = new Crew('Red Hair Pirates', 'Red Force', '', [testShanks]);

    jest.spyOn(crew, 'insertDetailedInfo').mockResolvedValue(undefined);
    jest.spyOn(crew, 'displayMembers').mockImplementation(() => {});
    captain = crew.captain;
  });

  test('properly changes captain', () => {
    const zoro = new Pirate('Roronoa Zoro', 0, '', 'Swordsman', '', false);
    captain.changeRecruitmentStatus(true);
    captain.recruitMember(zoro);
    captain.assignNewCaptain(zoro);
    expect(zoro === crew.captain.pirate).toBe(true);
  });

  test('Throws error when trying to assign outsider as new Captain', () => {
    const outsider = new Pirate('Roronoa Zoro', 0, '', 'Swordsman', '', false);
    expect(() => captain.assignNewCaptain(outsider!)).toThrow(
      'Pirate is not a member of this crew!'
    );
  });

  test('Captain properly recruits new member in crew', () => {
    const newMember = new Pirate('Roronoa Zoro', 0, '', 'Swordsman', '', false);
    captain.changeRecruitmentStatus(true);
    captain.recruitMember(newMember);
    expect(captain.crew.members).toContain(newMember);
  });

  test('Throws error while Trying to add member when Recruitment is closed ', () => {
    captain.changeRecruitmentStatus(false);

    const newMember = new Pirate('Roronoa Zoro', 0, '', 'Swordsman', '', false);

    expect(() => captain.recruitMember(newMember)).toThrow(
      'Recruitment is Closed!'
    );
  });

  test('Properly kicks member from crew', () => {
    const zoro = new Pirate('Roronoa Zoro', 0, '', 'Swordsman', '', false);
    captain.changeRecruitmentStatus(true);
    captain.recruitMember(zoro);
    captain.kickMember(zoro);
    expect(captain.crew.members).not.toContain(zoro);
  });

  test('Properly opens Crew Recruitment', () => {
    const value: boolean = true;
    captain.changeRecruitmentStatus(value);

    expect(crew.HasRecruitment).toBe(value);
  });
});
