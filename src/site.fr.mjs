// Be Fit & Flex — version française de tout le texte et du catalogue (même structure que site.mjs).
// Les noms de couleurs restent en anglais comme identifiants ; leur traduction affichée est dans `colourNames`.
import * as EN from './site.mjs';

export const site = {
  ...EN.site,
  tagline: 'Des vêtements de sport pour celles et ceux qui bougent avec intention.',
  description:
    'Be Fit & Flex : des vêtements de sport haut de gamme pour les femmes et les hommes ambitieux, déterminés et pleinement eux-mêmes. Des pièces respirantes, extensibles et souples qui allient style, confort et performance.',
  payments: ['Visa', 'Mastercard', 'Apple Pay', 'Google Pay', 'Shop Pay', 'Paiement à la livraison (Émirats)'],
};

export const seo = {
  keywords: [
    'Be Fit & Flex', 'Be Fit and Flex', 'befitandflex', 'vêtements de sport Dubaï', 'vêtements de sport femme', 'vêtements de sport homme',
    'tenue de sport haut de gamme', 'ensemble de sport femme', 'brassière et legging', 'legging gainant', 'veste zippée de sport',
    'survêtement femme', 'survêtement homme', 'survêtement à capuche', 't-shirt de sport', 'débardeur femme', 'tenue de yoga',
    'vêtements de fitness', 'athleisure', 'vêtements de sport respirants', 'vêtements de sport extensibles', 'précommande vêtements de sport',
    'vêtements de sport Cameroun', 'vêtements de sport Afrique', 'vêtements de sport Émirats',
  ],
  home: {
    title: 'Be Fit & Flex | Vêtements de sport haut de gamme pour femmes et hommes',
    description: 'Découvrez Be Fit & Flex : ensembles de sport, brassières, leggings, vestes zippées, survêtements, t-shirts et débardeurs respirants et extensibles pour femmes et hommes. Précommandez dès maintenant.',
  },
  shop: {
    title: 'Boutique vêtements de sport femme et homme | Ensembles, survêtements et t-shirts | Be Fit & Flex',
    description: 'La collection Be Fit & Flex : ensembles Sculpt, vestes zippées, survêtements et débardeurs pour femmes, survêtements à capuche et t-shirts pour hommes. Des vêtements de sport respirants et extensibles.',
  },
  about: {
    title: 'Notre histoire | Be Fit & Flex, vêtements de sport créés à Dubaï',
    description: 'Be Fit & Flex est une marque de vêtements de sport haut de gamme née à Dubaï, créée par la coach en état d’esprit et bien-être Letchance Ngassa : style, confort et performance pour votre quotidien.',
  },
  size: {
    title: 'Guide des tailles | Be Fit & Flex',
    description: 'Trouvez votre taille idéale avec le guide des tailles Be Fit & Flex pour femmes et hommes : tour de poitrine, de taille et de hanches en centimètres.',
  },
  help: {
    title: 'Aide, livraison et retours | Be Fit & Flex',
    description: 'Livraison, précommandes, retours et entretien de vos vêtements Be Fit & Flex. Contactez-nous sur WhatsApp, Instagram ou par e-mail.',
  },
};

export const genders = [
  { id: 'women', name: 'Femmes' },
  { id: 'men', name: 'Hommes' },
];

export const categories = [
  { id: 'women-sets', gender: 'women', name: 'Ensembles Sculpt', blurb: 'Brassière demi-zippée et legging taille haute, assortis.' },
  { id: 'women-jackets', gender: 'women', name: 'Vestes zippées', blurb: 'Vestes zippées ajustées avec passe-pouces, associées à un cycliste.' },
  { id: 'women-tracksuits', gender: 'women', name: 'Survêtements', blurb: 'Survêtements courts style varsity avec broderie dorée.' },
  { id: 'women-tanks', gender: 'women', name: 'Débardeurs', blurb: 'Débardeurs dos nageur ajustés et respirants, avec notre logo signature.' },
  { id: 'men-tracksuits', gender: 'men', name: 'Survêtements', blurb: 'Survêtements zippés à capuche pour l’entraînement, les voyages et le quotidien.' },
  { id: 'men-tees', gender: 'men', name: 'T-shirts', blurb: 'T-shirts doux et respirants pour tous les jours, avec notre emblème FF et notre logo.' },
];

export const colourHex = EN.colourHex;

// How each colour is shown on the French pages.
export const colourNames = {
  Black: 'Noir', Burgundy: 'Bordeaux', Sunset: 'Sunset (jaune et orange)', Sand: 'Sable', Pink: 'Rose',
  Teal: 'Bleu canard', Red: 'Rouge', White: 'Blanc', 'Royal Blue': 'Bleu roi',
};

const fr = {
  'sculpt-set': {
    name: 'Ensemble Sculpt',
    description: 'Notre ensemble signature. Une brassière dos nageur demi-zippée avec bande dorée Be Fit & Flex, associée à un legging 7/8 taille haute aux coutures galbantes et à l’emblème FF brodé or. Respirant, extensible dans les quatre sens et non transparent en squat : il sculpte, maintient et bouge avec vous.',
    details: ['Zip frontal pour l’enfiler et l’enlever facilement', 'Dos nageur avec emblème FF pour une liberté de mouvement totale', 'Legging 7/8 taille haute, non transparent, aux coutures galbantes', 'Tissu respirant, évacuant la transpiration, extensible dans les quatre sens', 'Emblème FF brodé or'],
  },
  'flex-zip-jacket-set': {
    name: 'Ensemble veste zippée Flex',
    description: 'Une veste zippée seconde peau avec col montant, poignets à passe-pouces et poches zippées, finie par un écusson FF brodé or sur la poitrine et Be Fit & Flex dans le dos. Associée à un cycliste noir taille haute avec l’emblème FF doré. Du studio à la sortie d’école.',
    details: ['Veste ajustée qui affine la taille, aux coutures galbantes', 'Poignets à passe-pouces et poches latérales zippées', 'Écusson FF doré sur la poitrine, Be Fit & Flex dans le dos', 'Cycliste noir taille haute avec emblème FF doré', 'Tissu doux, respirant, extensible dans les quatre sens'],
  },
  'varsity-cropped-tracksuit': {
    name: 'Survêtement court Varsity',
    description: 'Une veste de survêtement courte et zippée avec passepoils contrastés et écusson FF brodé or, un jogging assorti à bandes latérales et taille élastiquée, porté avec notre brassière Be Fit & Flex blanche à liseré rouge. Sportif, élégant et fait pour une vie en mouvement.',
    details: ['Veste courte zippée à passepoils contrastés', 'Écusson FF brodé or sur la veste et le jogging', 'Jogging à bandes latérales et taille élastiquée', 'Porté avec la brassière Be Fit & Flex (blanche à liseré rouge)', 'Maille extensible, douce et respirante'],
  },
  'classic-hooded-tracksuit': {
    name: 'Survêtement classique à capuche',
    description: 'Un survêtement zippé à capuche pour homme, avec passepoils contrastés, écusson FF brodé or sur la poitrine et la jambe, et Be Fit & Flex en lettres cursives dans le dos. Décontracté, respirant et fait pour l’entraînement, les voyages et tout le reste.',
    details: ['Veste zippée à capuche avec passepoils contrastés', 'Be Fit & Flex en lettres cursives dans le dos', 'Écusson FF brodé or sur la poitrine et le jogging', 'Jogging coupe droite avec passepoils latéraux et poches', 'Coupe homme classique'],
  },
  'logo-racer-tank': {
    name: 'Débardeur Logo Racer',
    description: 'Un débardeur ajusté dos nageur, à encolure arrondie, avec le logo Be Fit & Flex bien visible sur la poitrine. Léger et respirant : sous une veste ou seul, de l’entraînement au week-end.',
    details: ['Silhouette ajustée dos nageur', 'Logo Be Fit & Flex imprimé sur la poitrine', 'Tissu extensible léger et respirant', 'Coupe lisse et flatteuse'],
  },
  'chest-logo-tee': {
    name: 'T-shirt Logo poitrine',
    description: 'Un t-shirt homme ajusté à col rond, avec un logo Be Fit & Flex discret sur la poitrine. Minimaliste, respirant et extensible : le t-shirt que vous porterez tous les jours.',
    details: ['Logo Be Fit & Flex discret sur la poitrine', 'Col rond ajusté, manches courtes', 'Tissu extensible respirant', 'Coupe homme classique'],
  },
  'ff-emblem-tee': {
    name: 'T-shirt Emblème FF',
    description: 'Un t-shirt homme épuré à col rond, avec notre emblème FF brodé or sur la poitrine. Doux, respirant et facile à porter : l’essentiel du quotidien avec une touche de luxe.',
    details: ['Emblème FF brodé or', 'Col rond classique, manches courtes', 'Toucher coton doux, respirant et extensible', 'Coupe homme classique'],
  },
  'signature-logo-tee': {
    name: 'T-shirt Logo Signature',
    description: 'Un t-shirt homme blanc impeccable à col rond, avec Be Fit & Flex imprimé en grand sur la poitrine. Portez le mouvement : à la salle, en déplacement ou au brunch.',
    details: ['Grand logo Be Fit & Flex centré', 'Col rond classique, manches courtes', 'Tissu doux et respirant', 'Coupe homme classique'],
  },
};
export const products = EN.products.map((p) => ({ ...p, ...(fr[p.slug] || {}), colours: p.colours.map((c) => ({ ...c, label: colourNames[c.name] || c.name })) }));

export const home = {
  heroTitle: 'Bougez avec style.',
  heroSub: 'Soyez en forme. Soyez souple. Soyez confiant·e.',
  heroText: [
    'Des vêtements de sport haut de gamme conçus pour les femmes et les hommes déterminés, ambitieux et pleinement eux-mêmes.',
    '<b>Be Fit &amp; Flex</b> vous propose des vêtements de sport respirants, extensibles et souples, qui allient style, confort et performance pour accompagner votre mode de vie.',
    'Que vous vous entraîniez, fassiez vos courses ou profitiez de votre quotidien, nos créations élégantes et valorisantes vous aident à être belle ou beau, à vous sentir bien et à laisser rayonner votre confiance.',
  ],
  heroTagline: 'Habillez-vous avec style. Bougez avec confiance. Vivez à votre façon.',
  premiumTitle: 'Des vêtements de sport haut de gamme, faits pour la vie.',
  premiumText: 'Chaque pièce est taillée dans un tissu doux et performant qui respire avec vous, s’étire avec vous et reste aussi élégant au brunch que sur le tapis.',
  values: [
    { title: 'Respirant', text: 'Un tissu léger qui évacue la transpiration et vous garde au frais et au sec, même sous la chaleur de Dubaï.' },
    { title: 'Extensible dans les quatre sens', text: 'Il suit chacun de vos mouvements, des étirements de yoga aux trajets du quotidien, et garde sa forme.' },
    { title: 'Fait pour votre quotidien', text: 'Galbant, non transparent en squat et flatteur. Conçu pour vous accompagner avec style de l’entraînement à la vie de tous les jours.' },
  ],
  comingSoon: 'Notre première collection arrive bientôt. Précommandez dès maintenant pour réserver votre taille, ou inscrivez-vous pour être la première ou le premier informé de sa sortie.',
  story: [
    'Be Fit & Flex est née sur le tapis. Spécialiste du Mind & Body Movement auprès des femmes de 30 ans et plus à Dubaï, Letchance Ngassa voulait des vêtements de sport aussi agréables que la pratique elle-même : qui maintiennent, mettent en valeur et sont faits pour bouger.',
    'Chaque pièce est conçue pour vous aider à vous sentir bien dans votre corps, que vous enchaîniez une séquence de yoga, que vous vous entraîniez intensément ou que vous viviez simplement votre journée.',
  ],
};

export const sizeGuide = {
  note: 'Mesures en centimètres. Si vous êtes entre deux tailles, choisissez la plus grande pour une coupe plus ample ou la plus petite pour plus de maintien.',
  rows: EN.sizeGuide.rows,
};

export const faq = [
  ['Où livrez-vous ?', 'Nous livrons dans tous les Émirats arabes unis, et à l’international sur demande, y compris en Afrique. Les options et frais de livraison sont indiqués au moment de la commande.'],
  ['Comment choisir ma taille ?', 'Consultez notre guide des tailles. Si vous hésitez entre deux tailles, écrivez-nous sur WhatsApp et nous vous aiderons à choisir.'],
  ['Puis-je retourner ou échanger un article ?', 'Les articles non portés, avec leurs étiquettes, peuvent être échangés ou retournés dans les 14 jours suivant la livraison. Consultez notre politique de retour lors de la commande pour tous les détails.'],
  ['Comment entretenir mes vêtements de sport ?', 'Lavez à froid, sur l’envers, avec des couleurs similaires. Pas de sèche-linge et ne repassez pas le logo. Séchez à plat pour préserver la forme et l’élasticité.'],
];
