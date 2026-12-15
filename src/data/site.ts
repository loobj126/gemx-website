// All editable site content lives here.
// Product photos live in src/assets/ and are optimised automatically at build time.
import type { ImageMetadata } from 'astro';
import imgCarbon from '../assets/product-carbon-black-pellet.webp';
import imgPks from '../assets/product-carbonized-pks.webp';
import imgCoconut from '../assets/product-carbonized-coconut-shell.webp';
import imgEfb from '../assets/product-efb-pellets.webp';
import imgPlant from '../assets/product-power-plant.webp';

export const site = {
  name: 'GemX Biomass',
  shortName: 'GEMX',
  tagline: 'Sustainable BioEnergy from Malaysian biomass',
  description:
    'GemX Biomass produces empty fruit bunch (EFB) pellets, carbon black pellets, carbonized palm kernel shell (PKS) and carbonized coconut shell for clean energy, supplying power plants and industry.',
  email: 'sales@gemx.com.my',
  phone: '', // e.g. '+60 12-345 6789' — leave empty to hide
  whatsapp: '', // digits only, e.g. '60123456789' — leave empty to hide
  address: ['37-2, Jalan PJU 5/9, Dataran Sunway', '47810 Petaling Jaya, Selangor, Malaysia'],
  mapQuery: '37-2, Jalan PJU 5/9, Dataran Sunway, 47810 Petaling Jaya, Selangor',
  logo: '/images/gemx-logo.png',
  logoLight: '/images/gemx-logo-white.png', // used on the dark footer
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Products & Services', href: '/services/' },
  { label: 'Contact', href: '/contact-us/' },
];

export type Product = {
  slug: string;
  name: string;
  short: string;
  body: string;
  points: string[];
  image: ImageMetadata;
};

export const products: Product[] = [
  {
    slug: 'efb-carbon-black-pellet',
    name: 'EFB Carbon Black Pellet',
    short: 'High-carbon pellet for demanding bioenergy equipment.',
    body:
      'A sustainable biomass fuel made from empty fruit bunches, a by-product of palm oil milling. Our processing technology gives it a higher carbon content, making it suited to bioenergy equipment with stricter fuel requirements.',
    points: ['Made from palm EFB', 'Higher carbon content', 'For high-specification boilers'],
    image: imgCarbon,
  },
  {
    slug: 'carbonized-pks',
    name: 'Carbonized PKS',
    short: 'High-carbon charcoal made from palm kernel shell.',
    body:
      'Palm kernel shell (PKS) is the hard shell left after palm kernels are extracted at the mill. Carbonizing it in a low-oxygen kiln drives off moisture and volatile matter, leaving a dense, high-carbon charcoal for use as a solid fuel or as feedstock for activated carbon.',
    points: ['Made from palm kernel shell', 'Carbonized for higher carbon content', 'Solid fuel and activated-carbon feedstock'],
    image: imgPks,
  },
  {
    slug: 'carbonized-coconut-shell',
    name: 'Carbonized Coconut Shell',
    short: 'Hard, dense charcoal made from coconut shell.',
    body:
      'Coconut shells left over from coconut processing are carbonized in a low-oxygen kiln, turning them into a hard, dense charcoal. It is used as a solid fuel and is a widely used raw material for producing activated carbon.',
    points: ['Made from coconut shell', 'Hard, dense charcoal', 'Solid fuel and activated-carbon feedstock'],
    image: imgCoconut,
  },
  {
    slug: 'efb-pellets',
    name: 'EFB Pellets',
    short: 'Renewable fuel that turns palm waste into energy.',
    body:
      'A renewable biomass fuel made from empty fruit bunches. Turning this agricultural waste into pellets helps with waste management, cuts greenhouse gas emissions and supports the move to renewable energy.',
    points: ['Turns agricultural waste into fuel', 'Helps reduce greenhouse gas emissions', 'Supports the shift to renewables'],
    image: imgEfb,
  },
  {
    slug: 'biomass-power-plant',
    name: 'Biomass Power Plant Solutions',
    short: 'Renewable heat and power from biomass.',
    body:
      'A biomass power plant burns biomass to produce heat, which raises steam to drive a turbine and generator. It works much like a coal-fired plant, but runs on renewable biomass instead of fossil fuel. We supply fuel and solutions for these plants.',
    points: ['Steam turbine generation', 'Renewable alternative to coal', 'Fuel supply partnership'],
    image: imgPlant,
  },
];
