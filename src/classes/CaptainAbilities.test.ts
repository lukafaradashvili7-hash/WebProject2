import Captain from './CaptainAbilities.js';
import Pirate from './classPirate.js';
import Crew from './classCrew.js';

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

  test('Should properly changes captain', () => {
    //Arrange
    const zoro = new Pirate('Roronoa Zoro', 0, '', 'Swordsman', '', false);
    captain.changeRecruitmentStatus(true);
    captain.recruitMember(zoro);

    //Act
    captain.assignNewCaptain(zoro);

    //Assert
    expect(zoro === crew.captain.pirate).toBe(true);
  });

  test('Throws error when trying to assign outsider as new Captain', () => {
    //Arrange
    const outsider = new Pirate('Roronoa Zoro', 0, '', 'Swordsman', '', false);

    //Act+Assert
    expect(() => captain.assignNewCaptain(outsider!)).toThrow(
      'Pirate is not a member of this crew!'
    );
  });

  test('Should properly recruits new member in crew by captaim', () => {
    //Arrange
    const newMember = new Pirate('Roronoa Zoro', 0, '', 'Swordsman', '', false);
    captain.changeRecruitmentStatus(true);

    //Act
    captain.recruitMember(newMember);

    //Assert
    expect(captain.crew.members).toContain(newMember);
  });

  test('Throws error while Trying to add member when Recruitment is closed ', () => {
    //Arrange
    captain.changeRecruitmentStatus(false);
    const newMember = new Pirate('Roronoa Zoro', 0, '', 'Swordsman', '', false);

    //Act+Assert
    expect(() => captain.recruitMember(newMember)).toThrow(
      'Recruitment is Closed!'
    );
  });

  test('Should properly kicks member from crew', () => {
    //Arrange
    const zoro = new Pirate('Roronoa Zoro', 0, '', 'Swordsman', '', false);
    captain.changeRecruitmentStatus(true);
    captain.recruitMember(zoro);

    //Act
    captain.kickMember(zoro);

    //Assert
    expect(captain.crew.members).not.toContain(zoro);
  });

  test('Should properly opens Crew Recruitment', () => {
    //Arrange
    const value: boolean = true;

    //Act
    captain.changeRecruitmentStatus(value);

    //Assert
    expect(crew.HasRecruitment).toBe(value);
  });
});
