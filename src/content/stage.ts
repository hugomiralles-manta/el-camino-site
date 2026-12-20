/**
 * Copy of /stages/ — a date, price or link change happens here only.
 * Type plain spaces before : ! ? and €, they are made non-breaking at the bottom.
 */
import { company } from './company';

const email = company.emails.communication;
const formUrl = 'https://drive.google.com/file/d/11hgxpT591sW6h4yEsBUR_Vxrk1fiFojV/view?usp=sharing';
const cgvUrl = 'https://drive.google.com/file/d/1wQM8-7UjdavRHyWM26Fnx7AGAek9Urze/view?usp=sharing';
const mapUrl = 'https://maps.app.goo.gl/9TPuVbuvasB12q6n8';

// Inline links, for the sentences rendered with `set:html`.
const external = (href: string, text: string) =>
  `<a class="stage-link" href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;
const mail = (text: string = email) => `<a class="stage-link" href="mailto:${email}">${text}</a>`;

type FaqBlock = string | { title: string } | { list: string[] } | { html: string };

const faq: { question: string; answer: FaqBlock[] }[] = [
  {
    question: 'Qui propose ce stage et pourquoi ?',
    answer: [
      'Elisabeth (Zaza) est chanteuse et comédienne. Quand elle chante, au-delà de la technique vocale, elle vit ce qu’elle chante dans tout son corps.',
      'Karine est traductrice et parolière. Quand elle écrit, au-delà du sens des mots, elle met de la musique et du rythme dans toutes ses phrases.',
      'En 2018, leurs deux univers se sont rencontrés sur une scène de théâtre et, depuis, elles ont coréalisé de nombreux projets de pièces de théâtre, de comédies musicales, de spectacles musico-théâtraux et d’écriture de chansons. Aujourd’hui, elles ont envie de partager l’enthousiasme né de cette collaboration et de vous transmettre le plaisir de créer ensemble.',
    ],
  },
  {
    question: 'En quoi consiste le stage ?',
    answer: [
      'Nous allons prendre plusieurs chansons connues comme base de travail.',
      { title: 'Écriture :' },
      {
        list: [
          'Analyser ce qui constitue la particularité des textes de chansons (avec un corpus supplémentaire à l’appui)',
          'Exercices d’écriture pour libérer la créativité',
          'Réécriture des textes avec contraintes d’écriture sur la forme',
          'Réécriture des textes avec contraintes d’écriture sur le fond',
        ],
      },
      { title: 'Chant :' },
      {
        list: [
          'Technique vocale (justesse, rythme, placement de la voix, etc.) à partir des chansons existantes',
          'Théâtralité et musicalité',
          'Interprétation du nouveau texte (jeu, adéquation entre le sens du texte et la manière de le chanter)',
          'Travail technique avec le nouveau texte',
        ],
      },
      { title: 'Restitution :' },
      {
        list: [
          'Restitution pour les familles, les ami·e·s et les résident·e·s du domaine en fin de stage, chacun·e selon ses envies',
          'Concert mis en espace selon les thématiques abordées dans les chansons',
        ],
      },
    ],
  },
  {
    question: 'À qui s’adresse ce stage ?',
    answer: [
      'Si vous vous reconnaissez dans au moins un de ces profils, ce stage est pour vous !',
      {
        list: [
          'Vous adorez les comédies musicales',
          'Vous chantez à tue-tête sous la douche (ou dans votre voiture, ou en faisant le ménage)',
          'Une chanson peut tout à coup vous faire pleurer (ou éclater de rire)',
          'Chanter au quotidien vous met de bonne humeur',
          'Vous retenez facilement les paroles des chansons (ou des bouts)',
          'Vous connaissez encore par cœur les tubes de votre enfance',
          'Vous adorez écrire',
          'Vous aimez exprimer vos émotions à l’écrit (poèmes, par exemple)',
          'Vous n’avez jamais essayé d’écrire, mais il y a certains textes de chansons que vous adorez car vous avez l’impression qu’ils ont été écrits pour vous',
          'Vous vous êtes déjà amusé·e à réécrire un texte de chanson pour un anniversaire (ou un départ à la retraite ou un mariage)',
        ],
      },
    ],
  },
  {
    question: 'Je ne suis pas musicien·ne, je chante faux et/ou je n’ai jamais écrit. Est-ce que je peux participer à ce stage ?',
    answer: [
      'Bien sûr ! Ce stage est conçu pour des amateurs et amatrices. Nous l’avons pensé de sorte que tout le monde puisse y trouver son compte. Si vous n’avez pas envie de chanter en solo, vous chanterez en groupe. Si vous ne vous sentez pas à l’aise à l’écrit, les exercices sont là pour débloquer la créativité, et si ça ne suffit pas à vous donner confiance en vous, les sessions d’écriture en groupe feront tomber les dernières inhibitions. Aucun jugement, chacun·e à son rythme, seul·e ou à plusieurs, selon son grain de folie.',
    ],
  },
  {
    question: 'Est-ce un stage de composition musicale ?',
    answer: [
      'Non, c’est un stage de technique vocale et d’écriture. Nous travaillerons exclusivement sur des chansons dont la musique est déjà créée.',
    ],
  },
  {
    question: 'Je suis musicien·ne, puis-je apporter mon instrument de musique (guitare, p. ex.) ?',
    answer: [
      'Oui, si vous êtes en mesure d’accompagner spontanément les chansons, faites-vous plaisir ! Ou pour les soirées musicales.',
    ],
  },
  {
    question: 'Où va-t-on écrire et chanter ?',
    answer: [
      'Les sessions d’écriture en petits groupes auront lieu dans la salle commune du gîte (voire dehors si la météo le permet) et les sessions de chant dans la salle de spectacle.',
    ],
  },
  {
    question: 'Comment s’articule le stage ?',
    answer: [
      'Plusieurs formes de travail sont prévues : chant tous ensemble, technique vocale et écriture en demi-groupes, écriture en solo ou par deux, mise en voix en demi-groupes, restitution ensemble.',
    ],
  },
  {
    question: 'Puis-je m’inscrire au stage sans prendre l’hébergement et la pension ?',
    answer: [
      'Non, le stage est conçu comme une expérience globale du vendredi soir au dimanche soir. Vous vous offrez une parenthèse au cœur des Vosges, hors du tumulte du quotidien. Vous profitez ainsi d’un week-end complet consacré uniquement à l’artistique et au plaisir dans un domaine magnifique.',
    ],
  },
  {
    question: 'Où va-t-on dormir ?',
    answer: [
      'Les participant·e·s seront hébergés dans 4 gîtes autonomes de 4 ou 5 lits simples équipés chacun d’une salle de bain et de toilettes. Si vous souhaitez une chambre individuelle ou double ou un gîte pour deux, merci de nous le faire savoir afin que nous vous mettions en contact avec la direction du domaine Beubois. Dans ce cas-là, la disponibilité n’est pas garantie et le surcoût sera à vos frais.',
    ],
  },
  {
    question: 'Où va-t-on manger ?',
    answer: [
      'Les repas du vendredi soir et du dimanche midi seront pris à l’auberge panoramique du domaine. Ambiance cosy et belle vue sur les Vosges ! Les repas du samedi midi et soir seront pris au gîte dans la salle commune (repas préparé par le domaine et mis à notre disposition dans la cuisine du gîte) ou sur la terrasse si la météo le permet. Les petits-déjeuners seront pris dans la salle commune du gîte.',
    ],
  },
  {
    question: 'Je suis végétarien·ne, est-ce un problème ?',
    answer: ['Aucun problème ! Il suffit de le signaler à l’inscription et un menu adapté sera prévu.'],
  },
  {
    question: 'Où puis-je prendre connaissance des conditions générales de vente ?',
    answer: [
      { html: `Vous trouverez le lien dans notre formulaire d’inscription ou en cliquant ici: ${external(cgvUrl, 'CGV')}` },
    ],
  },
];

const copy = {
  title: 'Stage de chant et d’écriture de chansons',
  dates: 'au 28 au 30 mai 2027',
  place: 'au domaine du Beubois à Orbey (68)',
  hook: 'Offrez-vous une parenthèse artistique au cœur des Vosges pendant tout un week-end !',
  promise: 'Mettez-vous dans la peau d’un artiste pendant deux jours et apprenez à chanter et à écrire vos propres textes de chanson.',
  teaser: 'Un atelier musical d’un genre nouveau vous attend !',

  intro: [
    'Vous aimez chanter ? Ou bien vous en rêvez, mais vous n’osez pas ? Vous avez plein de choses à dire en musique, mais vous ne savez pas comment vous y prendre ? Vous voulez découvrir pourquoi certaines paroles vous restent dans l’oreille ?',
    'Rejoignez-nous du vendredi 28 au dimanche 30 mai pour vivre une expérience musicale originale !',
    'Au programme : chant, réécriture de chansons, plaisir de la création, interprétation et restitution devant un petit public bienveillant.',
  ],

  practical: {
    dates: {
      label: 'Dates :',
      text: 'du vendredi soir 28 au dimanche soir 30 mai 2027. Accueil entre 16h30 et 18h le vendredi soir, fin du stage à 18h le dimanche',
    },
    activities: {
      label: 'Activités :',
      text: 'chant (technique vocale et interprétation) et réécriture de chansons (techniques d’écriture, exercices créatifs)',
    },
    place: {
      label: 'Lieu :',
      html: `Domaine du Beubois, 68370 Orbey ${external(mapUrl, '(carte)')}`,
    },
    teachers: {
      label: 'Intervenantes :',
      text: 'Elisabeth von Buxhoeveden pour le chant et Karine Darcos pour l’écriture de chansons',
    },
    programme: {
      label: 'Déroulement du stage :',
      note: '(à titre indicatif)',
      days: [
        {
          day: 'Vendredi soir',
          slots: [{ time: '', activity: 'installation et cours de chant' }],
        },
        {
          day: 'Samedi',
          slots: [
            { time: '9h-12h', activity: 'chant en groupe entier, puis ateliers chant et écriture en demi-groupes' },
            { time: '13h30-17h', activity: 'ateliers chant et écriture en demi-groupes et mise en commun' },
            { time: 'Soir', activity: 'jeux musicaux' },
          ],
        },
        {
          day: 'Dimanche',
          slots: [
            { time: '9h-12h', activity: 'chant en groupe entier, puis ateliers chant et écriture en demi-groupes' },
            { time: '13h30-16h', activity: 'ateliers et mise en commun' },
            { time: '16h30-17h30', activity: 'restitution (devant vos proches et les résident·e·s du domaine)' },
          ],
        },
      ],
    },
    price: {
      label: 'Prix :',
      includes: 'Le prix comprend l’animation (deux intervenantes) et les supports pédagogiques, la cotisation, l’hébergement en gîte de montagne avec pension complète (dont deux repas à l’auberge panoramique) et le ménage en fin de séjour',
      earlyBird: 'Tarif dégressif : n’attendez pas pour vous inscrire !',
      tiers: [
        { name: 'Tarif Presto :', price: '390 €', condition: 'si vous vous inscrivez avant le 28.02' },
        { name: 'Tarif Allegro :', price: '415 €', condition: 'si vous vous inscrivez avant le 05.04' },
        { name: 'Tarif Adagio :', price: '440 €', condition: 'si vous inscrivez après le 05.04' },
      ],
    },
  },

  registration: {
    title: 'Inscription :',
    html: `Téléchargez les ${external(cgvUrl, 'conditions générales de vente')} et le ${external(formUrl, 'formulaire d’inscription')} et renvoyez le formulaire dûment complété à ${mail()}`,
    closing: 'Nous nous réjouissons de partager avec vous ce stage de chant et d’écriture de chansons et nous vous promettons un week-end hors du temps dans une bulle de nature et de convivialité !',
    signOff: 'Musicalement vôtre,',
    signature: 'Karine et Zaza',
    doubt: 'Encore un doute ?',
    faqPointer: 'Consultez notre FAQ ci-dessous !',
  },

  faq,

  callToAction: {
    title: 'Venez chanter avec nous !',
    questionsHtml: `Si vous avez encore des questions, ${mail('contactez-nous')} !`,
    formHtml: `Sinon, ${external(formUrl, 'cliquez ici pour télécharger le formulaire d’inscription')} et renvoyez-le vite à ${mail()}`,
    final: 'Karine et Zaza n’attendent plus que vous pour chanter !',
  },

  company: {
    blurb: 'La compagnie Fusibles & Dentelles, c’est aussi un duo guitare-voix. Pour en savoir plus et découvrir son univers, c’est par ici :',
    website: 'fusiblesetdentelles.fr',
    handle: '@Fusiblesetdentelles',
  },
};

export const stage: typeof copy = JSON.parse(JSON.stringify(copy), (_key, value) =>
  typeof value === 'string' ? value.replace(/ (?=[:!?€])/g, '\u00a0') : value,
);
