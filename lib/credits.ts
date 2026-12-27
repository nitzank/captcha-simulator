export type Credit = {
  /** Written the way they write it on Unsplash. */
  name: string;
  user: string;
  /** Files in public/pictures made from their photos. */
  pictures: string[];
};

export const CREDITS: Credit[] = [
  { name: 'Tord Romundstad', user: 'torskenfoto', pictures: ['1-1'] },
  { name: 'Heng Chiu', user: 'chiuchuuu', pictures: ['1-2'] },
  { name: 'Gabriel Almanzar', user: 'gabrielalmanzar', pictures: ['1-3'] },
  { name: 'Michael Schiffer', user: 'michael_schiffer_design', pictures: ['1-4', '1-5'] },
  { name: 'Ivan Cortez', user: 'ivancortez14', pictures: ['1-6'] },
  { name: 'IGOR LUNGU', user: 'ilungu01', pictures: ['1-7'] },
  { name: 'Adrien', user: 'add_rien_20', pictures: ['1-8'] },
  { name: 'Dash Khatami', user: 'dashxatami', pictures: ['1-9'] },
  { name: 'Annie Spratt', user: 'anniespratt', pictures: ['3-1'] },
  { name: 'Nick Brunner', user: 'nickbrunner', pictures: ['3-2'] },
  { name: 'Jorge Pinales', user: 'jorgepinals', pictures: ['3-3'] },
  { name: 'Debby Hudson', user: 'hudsoncrafted', pictures: ['3-4'] },
  { name: 'ZAKI ARIK', user: 'ariksyam', pictures: ['3-5'] },
  { name: 'Nigel Hoare', user: 'dementedpixel', pictures: ['3-6'] },
  { name: 'Anant Jain', user: 'anant90', pictures: ['3-7'] },
  { name: 'jurien huggins', user: 'jurienh', pictures: ['3-8'] },
  { name: 'Eric Prouzet', user: 'eprouzet', pictures: ['3-9'] },
  { name: 'Vidar Nordli-Mathisen', user: 'vidarnm', pictures: ['4-1'] },
  { name: 'Michael Discenza', user: 'mdisc', pictures: ['4-2'] },
  { name: 'Fazliddin Murodjonov', user: 'fazliddin_murodjonov', pictures: ['4-3'] },
  { name: 'Gris de Paris', user: 'gris_de_paris', pictures: ['4-4'] },
  { name: 'Gabriel Tiveron', user: 'gabrieltiveron', pictures: ['4-5'] },
  { name: 'Artem Mihailov', user: 'mihailovart_pht', pictures: ['4-6'] },
  { name: 'Sterling Lanier', user: 'sterlinglanier', pictures: ['4-7'] },
  { name: 'Drew Harbour', user: 'drew_harbour', pictures: ['4-8'] },
  { name: 'Rhonda Davis', user: 'dixiesugr', pictures: ['4-9'] },
  { name: 'Allison Saeng', user: 'allisonsaeng', pictures: ['5-1'] },
  { name: 'Mike Meyers', user: 'mike_meyers', pictures: ['5-2'] },
  { name: 'Zachary Keimig', user: 'zacharykeimig', pictures: ['5-3'] },
  { name: 'asif mohomed', user: 'mohomed_asif', pictures: ['5-4'] },
  { name: 'Ian Talmacs', user: 'iantalmacs', pictures: ['5-5'] },
  { name: 'Hansjörg Rath', user: 'rathaa', pictures: ['5-6'] },
  { name: 'Piotr Makowski', user: 'm4quuv', pictures: ['5-8'] },
];

const REFERRAL = '?utm_source=captcha_frontier&utm_medium=referral';
export const UNSPLASH = `https://unsplash.com/${REFERRAL}`;
export const profile = ({ user }: Credit) => `https://unsplash.com/@${user}${REFERRAL}`;
