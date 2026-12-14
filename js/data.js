// data.js – the content of the map.
//
// SOURCES: every source link. Name: ['label on the page', 'link']
// ITEMS:   one block per logo or part. The name before the { must match
//          data-id="..." in the artwork in index.html.
//   subtitle  small grey line above the title
//   name      the title
//   text      what it is and what it does
//   ties      list under "Ties"
//   unknown   list under "Unknown"
//   sources   names from SOURCES
//   links     what lights up together with it (works both ways,
//             so each link only needs to be written once)
//             'sat' means the whole satellite in the middle

const SOURCES = {
  defensie2024:       ['Defensie, Nov 2024', 'https://www.defensie.nl/nieuws/20241122-nieuwe-satelliet-van-nederlandse-makelij'],
  defensie2025:       ['Defensie, Jun 2025', 'https://www.defensie.nl/actueel/nieuws/2025/06/12/nederlandse-bedrijven-ontwikkelen-satelliet-voor-defensie'],
  defensie2026:       ['Defensie, Sep 2026', 'https://www.defensie.nl/actueel/nieuws/2026/09/21/boswijk-opent-hal-die-ogen-en-oren-in-de-ruimte-van-energie-voorziet'],
  vliegendeHollander: ['De Vliegende Hollander, 2026', 'https://www.defensie.nl/magazines/de-vliegende-hollander/2026/editie-6/02_defensie-lanceert-space-command-onder-vleugels-clrs'],
  demcon:             ['Demcon', 'https://demcon.com/fso-and-partners-to-deliver-satellite-to-the-netherlands-in-2027/'],
  payload:            ['Payload', 'https://payloadspace.com/first-dutch-military-eo-sat-to-launch-in-2027/'],
  hollandHighTech:    ['Holland High Tech', 'https://hollandhightech.nl/en/news-calendar/news/pami-1-is-the-first-in-a-series-of-satellites-to-strengthen-dutch-space-capabilities'],
  fso:                ['FSO Instruments', 'https://www.fso-instruments.nl/item/pami-1/'],
  computable:         ['Computable', 'https://computable.nl/?p=370967'],
  bitsChips:          ['Bits&Chips', 'https://bits-chips.com/article/dutch-defense-gets-dutch-made-earth-observation-satellite-in-2027'],
  tnoLicence:         ['TNO, licence 2024', 'https://www.tno.nl/en/newsroom/2024/03/new-step-towards-ecosystem-laser/'],
  tnoClydeSpace:      ['TNO and AAC Clyde Space', 'https://www.tno.nl/en/newsroom/2024/05/aac-clyde-space-commercialize-tno-laser'],
  tnoHemicat:         ['TNO, HemiCAT 2023', 'https://www.tno.nl/en/newsroom/2023/03/tno-led-dutch-consortium-develop-hemicat/'],
  cosine:             ['cosine', 'https://www.cosine.eu/valk-unveiled-during-ministerial-visit-at-cosine-showcasing-pamis-dutch-innovation-in-space/'],
  dawn:               ['Dawn Aerospace', 'https://www.dawnaerospace.com/latest-news/pami'],
  mdaSaturn:          ['MDA Space USA, Saturn-200', 'https://mdaspaceusa.com/spacecraft/saturn-200/'],
  govconwire:         ['GovConWire', 'https://www.govconwire.com/?p=346888'],
  seops:              ['SEOPS', 'https://seops.space/news/seops-expands-launch-services-in-europe-via-partnership-with-netherlands-axient-systems/'],
  embassy:            ['Netherlands embassy US', 'https://www.netherlandsandyou.nl/web/united-states/w/axient-systems-bv-awarded-the-holland-on-the-hill-freddy-heineken-award'],
  prNewswire:         ['PR Newswire, 2024', 'https://prnewswire.com/news-releases/axient-expands-global-presence-with-establishment-of-a-wholly-owned-subsidiary-axient-systems-in-the-netherlands-302110010.html'],
  microwaveJournal:   ['Microwave Journal, Jan 2025', 'https://www.microwavejournal.com/articles/43285-rtxs-raytheon-awarded-529-m-contract-to-replenish-dutch-patriot-air-defense-system'],
  rtxPatriot:         ['RTX, Apr 2026', 'https://www.rtx.com/news/news-center/2026/04/08/the-netherlands-awards-rtxs-raytheon-a-627-million-contract-for-patriot-air-and-missile-defense'],
  industrialParticipation: ['Rijksoverheid, industriële participatie', 'https://www.rijksoverheid.nl/onderwerpen/commissariaat-militaire-productie/industriele-participatie-ip-militaire-goederen'],
  eoPortal:           ['eoPortal', 'https://eo-atlas.org/missions/pami-1']
};

const ITEMS = {
  def: {
    subtitle: 'Customer · co-funder · operator',
    name: 'Ministerie van Defensie',
    text: 'Ordered PAMI-1 and pays part of it. Its Space Command, founded in June 2026 within the Air and Space Force, will use it. Defence calls PAMI-1 “our own sovereign optical capability” (translated from Dutch).',
    ties: [
      'Also buys Patriot air defence from Raytheon (RTX), the company that co-funds PAMI-1.'
    ],
    unknown: [
      'Its share of the cost',
      'PAMI-1’s price',
      'Which of its purchases from Raytheon pays for PAMI-1'
    ],
    sources: ['defensie2024', 'defensie2026', 'vliegendeHollander'],
    links: ['sat', 'rtx']
  },

  ez: {
    subtitle: 'Co-funder',
    name: 'Ministerie van Economische Zaken',
    text: 'Co-funds PAMI-1. The project is also meant to give the Netherlands its own production facility for satellites.',
    ties: [
      'Its Commissariaat Militaire Productie is responsible for “industrial participation”: when Defence buys weapons abroad, the seller can be required to place orders with Dutch companies.',
      'The Commissariaat signed such a deal with Raytheon for an earlier laser project (HemiCAT, 2023).'
    ],
    unknown: [
      'Its share of the cost',
      'Whether a participation deal with Raytheon covers PAMI-1'
    ],
    sources: ['defensie2024', 'industrialParticipation', 'tnoHemicat'],
    links: ['sat', 'rtx']
  },

  rtx: {
    subtitle: 'Co-funder · the foreign investor',
    name: 'RTX (Raytheon)',
    text: 'US weapons maker. It helps fund PAMI-1 through “industrial participation”: when Defence buys weapons abroad, the Dutch government can require the seller to place orders with Dutch companies in return.',
    ties: [
      'Sells Patriot air defence to the Netherlands: US$529 million (Jan 2025) and US$627 million (Apr 2026). Neither is confirmed as the deal behind PAMI-1.',
      'Owned Blue Canyon, the maker of PAMI-1’s bus, until it sold it to MDA Space for about US$620 million (Nov 2026).',
      'Funded HemiCAT (2023), an earlier TNO-led Dutch laser project, through the same kind of deal.'
    ],
    unknown: [
      'How much it pays',
      'Which weapons purchase it offsets',
      'What it gets back'
    ],
    sources: ['demcon', 'payload', 'industrialParticipation', 'microwaveJournal', 'rtxPatriot', 'govconwire', 'tnoHemicat'],
    links: ['sat', 'bct', 'mda', 'tno']
  },

  fso: {
    subtitle: 'Laser terminal · co-leads the project',
    name: 'FSO Instruments',
    text: 'Delft company that started PAMI-1. It runs the PAMI Project Office, co-leads the group of companies with Axient, and builds the laser terminal.',
    ties: [
      'Joint venture of Demcon and VDL; VDL ETG holds 50%.',
      'Builds on laser technology licensed from TNO for 20 years (2024).'
    ],
    unknown: [
      'Value of its contract',
      'Whether it or Axient holds the main contract with Defence',
      'The laser’s data rate'
    ],
    sources: ['hollandHighTech', 'fso', 'bitsChips', 'computable', 'tnoLicence'],
    links: ['sat', 'p_laser', 'demcon', 'vdl', 'tno']
  },

  demcon: {
    subtitle: 'Co-owner of FSO Instruments',
    name: 'Demcon',
    text: 'Dutch high-tech engineering group. It is not named as a supplier of a part; it appears as one of the two owners of FSO Instruments.',
    ties: [
      'Co-owns FSO with VDL Groep.'
    ],
    unknown: [
      'Its exact share in FSO',
      'What it earns from PAMI-1'
    ],
    sources: ['computable', 'bitsChips', 'demcon'],
    links: []
  },

  vdl: {
    subtitle: 'Assembles the satellite',
    name: 'VDL ETG',
    text: 'Part of VDL Groep. It puts the whole satellite together in the Netherlands, on a production line set up with knowledge transferred from the US.',
    ties: [
      'VDL ETG also owns half of FSO Instruments, the laser terminal maker, so VDL is involved twice.'
    ],
    unknown: [
      'Contract value',
      'What the US knowledge transfer includes'
    ],
    sources: ['defensie2024', 'defensie2025', 'computable'],
    links: ['sat']
  },

  axient: {
    subtitle: 'Mission integration · co-leads the project',
    name: 'Axient Systems',
    text: 'Dutch branch in Delft (opened 2024) of a US company. It integrates and manages the mission and co-leads the group with FSO.',
    ties: [
      'Owned by Astrion (Huntsville, Alabama, US).',
      'Brought in SEOPS as launch partner.',
      'Won the 2026 Holland on the Hill Freddy Heineken Award; the embassy names it as PAMI-1’s mission integrator.'
    ],
    unknown: [
      'Contract value',
      'Whether it or FSO holds the main contract'
    ],
    sources: ['embassy', 'prNewswire', 'seops'],
    links: ['sat', 'astrion', 'seops']
  },

  astrion: {
    subtitle: 'US parent of Axient Systems',
    name: 'Astrion',
    text: 'US company based in Huntsville, Alabama. No part of the satellite is credited to it; it owns the Dutch company that runs the mission.',
    ties: [
      'Owns Axient Systems in Delft.'
    ],
    unknown: [
      'What it earns from PAMI-1'
    ],
    sources: ['embassy', 'prNewswire'],
    links: []
  },

  cosine: {
    subtitle: 'Both cameras',
    name: 'cosine',
    text: 'Camera maker in Sassenheim. It builds Valk, the main camera (very high resolution, developed under a Defence contract), and TScout HP, a heat camera that also works at night and through smoke, fog or dust.',
    ties: [
      'No ownership ties found.'
    ],
    unknown: [
      'Resolution: how small a thing it can see',
      'Spectral bands',
      'What it will look at'
    ],
    sources: ['cosine', 'eoPortal'],
    links: ['p_cam']
  },

  bct: {
    subtitle: 'The bus · now MDA Space USA',
    name: 'Blue Canyon Technologies',
    text: 'Company in Lafayette, Colorado, that makes the Saturn-200 platform: the body that carries the cameras and laser, with its power and pointing systems.',
    ties: [
      'Owned by Raytheon (RTX) until November 2026.',
      'Sold to MDA Space (Canada) for about US$620 million; now operates as MDA Space USA.'
    ],
    unknown: [
      'Who makes the computer, battery and radio inside',
      'PAMI-1’s mass and power'
    ],
    sources: ['mdaSaturn', 'govconwire'],
    links: ['p_bus', 'mda']
  },

  mda: {
    subtitle: 'New owner of Blue Canyon',
    name: 'MDA Space',
    text: 'Canadian space company. In November 2026 it completed its purchase of Blue Canyon from RTX, so the maker of PAMI-1’s bus changed owner in the middle of the project.',
    ties: [
      'Bought Blue Canyon for about US$620 million, all cash.'
    ],
    unknown: [
      'Whether the sale changes anything for PAMI-1'
    ],
    sources: ['govconwire', 'mdaSaturn'],
    links: ['p_bus']
  },

  dawn: {
    subtitle: 'The thruster',
    name: 'Dawn Aerospace',
    text: 'Supplies the SatDrive propulsion system, built with a docking and fuel-transfer port so the satellite can be refuelled in orbit.',
    ties: [
      'Calls PAMI-1 the first of six satellites in a constellation, which could grow to 16.'
    ],
    unknown: [
      'Fuel type and amount',
      'How far it can move'
    ],
    sources: ['dawn'],
    links: ['p_drive']
  },

  gtm: {
    subtitle: 'Solar panels',
    name: 'GTM Advanced Structures',
    text: 'Makes the solar panels in Ypenburg, The Hague. In September 2026 state secretary Boswijk opened its new hall, which raises output from 5 to about 100 panel sets a year.',
    ties: [
      'Defence says the hall lets it use more satellites in the coming years.'
    ],
    unknown: [
      'Panel size and power',
      'Contract value'
    ],
    sources: ['defensie2026'],
    links: ['p_solar']
  },

  seops: {
    subtitle: 'Deployment and launch',
    name: 'SEOPS',
    text: 'US launch-services company (Texas). It provides the hardware that holds PAMI-1 on the rocket and releases it in orbit, plus launch, testing and licensing support.',
    ties: [
      'Axient’s launch partner since November 2024; PAMI-1 is the first project they named.'
    ],
    unknown: [
      'Which rocket',
      'Launch site',
      'Exact orbit'
    ],
    sources: ['seops'],
    links: []
  },

  tno: {
    subtitle: 'Laser technology',
    name: 'TNO',
    text: 'Dutch public research organisation. Its laser technology, licensed to FSO, covers the terminal’s optical heads, optical benches and coarse pointing.',
    ties: [
      'TNO also licensed its laser terminal technology, separately, to AAC Clyde Space (Sweden).',
      'Led HemiCAT (2023), a laser project funded by Raytheon through industrial participation.'
    ],
    unknown: [
      'Its exact task as subcontractor'
    ],
    sources: ['tnoLicence', 'tnoClydeSpace', 'computable', 'tnoHemicat', 'defensie2024'],
    links: ['p_laser']
  },

  nlr: {
    subtitle: 'Task unknown',
    name: 'NLR',
    text: 'Netherlands Aerospace Centre, a public research institute. Named as a subcontractor, but no source says what it does on PAMI-1.',
    ties: [
      'No ties found.'
    ],
    unknown: [
      'Its task',
      'Its share of the money'
    ],
    sources: ['defensie2024'],
    links: []
  },

  p_laser: {
    subtitle: 'Part · FSO Instruments, on TNO technology',
    name: 'Laser terminal',
    text: 'Sends data by laser to a ground station and to other satellites; on PAMI-1 this is a demonstration. Laser links are seen as more secure than radio, because the beam is very narrow.',
    ties: [],
    unknown: [
      'Data rate',
      'Model name',
      'Ground station'
    ],
    sources: ['hollandHighTech', 'tnoClydeSpace'],
    links: []
  },

  p_cam: {
    subtitle: 'Part · cosine',
    name: 'Cameras',
    text: 'Two cameras, drawn as one: Valk takes very sharp visible and spectral images; TScout HP sees heat, so it also works at night and through smoke, fog or dust.',
    ties: [],
    unknown: [
      'Resolution',
      'Spectral bands',
      'Image width'
    ],
    sources: ['cosine', 'eoPortal'],
    links: []
  },

  p_solar: {
    subtitle: 'Part · GTM Advanced Structures',
    name: 'Solar panels',
    text: 'Power for the satellite.',
    ties: [],
    unknown: [
      'Size and number',
      'Power output'
    ],
    sources: ['defensie2026'],
    links: []
  },

  p_bus: {
    subtitle: 'Part · Saturn-200 by Blue Canyon',
    name: 'Bus (chassis)',
    text: 'The body everything is bolted onto: structure, power and pointing. Built for about 200 kg of payload; points to within 0.002°.',
    ties: [],
    unknown: [
      'Who makes the computer, battery and radio',
      'PAMI-1’s total mass'
    ],
    sources: ['mdaSaturn'],
    links: []
  },

  p_drive: {
    subtitle: 'Part · SatDrive by Dawn Aerospace',
    name: 'Thruster',
    text: 'Moves the satellite in orbit. It has a docking and fuel-transfer port, so it can be refuelled in space.',
    ties: [],
    unknown: [
      'Fuel',
      'How much it can manoeuvre'
    ],
    sources: ['dawn'],
    links: []
  }
};
