import Crew from '../../classes/classCrew.js';

export const crews = {
  redhairpirates: new Crew(
    'Red Hair Pirates',
    'Red Force',
    'imgs/red-hair-crew-pic.avif'
  ),
  strawhatpirates: new Crew(
    'Straw Hat Pirates',
    'Thousand Sunny',
    'imgs/straw-crew-pic.jpg'
  ),
  blackbeardpirates: new Crew('Blackbeard Pirates', 'Saber of Xebec', ''),
  crossguild: new Crew('Cross Guild', 'Unknown', ''),
  bigmompirates: new Crew('Big Mom Pirates', 'Queen Mama Chanter', ''),
  heartpirates: new Crew('Heart Pirates', 'Polar Tang', ''),
  firetankpirates: new Crew('Fire Tank Pirates', 'Nostra Castello', ''),
  sunpirates: new Crew('Sun Pirates', 'Snapper Head', ''),
  kujapirates: new Crew('Kuja Pirates', 'Perfume Yuda', ''),
  beautifulpirates: new Crew(
    'Beautiful Pirates',
    'Sleeping White Horse of the Forest',
    ''
  ),
};
