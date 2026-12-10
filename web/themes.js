const PALETTES = [
  { id: 'phosphor', name: 'Phosphor', background: '#0b1715', panel: '#17302b', screen: '#05110c', accent: '#a5f5b8', secondary: '#f4be70', border: '#578b72' },
  { id: 'ocean', name: 'Deep Ocean', background: '#071923', panel: '#123747', screen: '#03131d', accent: '#7ce3ea', secondary: '#91b8ff', border: '#4a8499' },
  { id: 'ember', name: 'Copper Ember', background: '#21120c', panel: '#463026', screen: '#140b08', accent: '#ffbd79', secondary: '#f47751', border: '#a06b4b' },
  { id: 'violet', name: 'Ultraviolet', background: '#171022', panel: '#312441', screen: '#0c0817', accent: '#dda8ff', secondary: '#86b6ff', border: '#785f9b' },
  { id: 'rose', name: 'Rose Neon', background: '#241018', panel: '#472438', screen: '#150810', accent: '#ffa6cf', secondary: '#ffdd83', border: '#a25f81' },
  { id: 'frost', name: 'Arctic Frost', background: '#101b22', panel: '#30404a', screen: '#09131a', accent: '#c1f4ff', secondary: '#f4e6b5', border: '#849da7' }
];

const OVERLAYS = [
  { id: 'glass', name: 'Glass', description: 'soft reflective sheen' },
  { id: 'scanline', name: 'CRT', description: 'horizontal scanlines' },
  { id: 'circuit', name: 'Circuit', description: 'fine electronic traces' },
  { id: 'grid', name: 'Grid', description: 'graph-paper lattice' },
  { id: 'diagonal', name: 'Stripes', description: 'angled brushed texture' },
  { id: 'carbon', name: 'Carbon', description: 'woven dark texture' }
];

const CLASSIC_THEMES = PALETTES.flatMap(palette => OVERLAYS.map(overlay => Object.freeze({
  ...palette,
  id: `${palette.id}-${overlay.id}`,
  name: `${palette.name} ${overlay.name}`,
  pattern: overlay.id,
  description: overlay.description
})));

// These listening rooms share a renderer across the standalone web and desktop apps.
const SIGNATURE_THEMES = [
  ['vinyl-lounge', 'Vinyl Lounge', 'Walnut, amber light & a record on the turntable', '#21130e', '#533020', '#2c1b13', '#ffd59a', '#ed9b36', '#956538', '#fff0d6', '#cfb48f', 'dark', '50%', 'Georgia, serif'],
  ['liquid-chrome', 'Liquid Chrome', 'Sculpted silver & fluid blue reflections', '#b5bdcf', '#d2d8e8', '#e6eaf3', '#203960', '#335fbb', '#8796b0', '#182d50', '#4a5a75', 'light', '42% 58% 61% 39% / 49% 38% 62% 51%', 'system-ui, sans-serif'],
  ['moss-mist', 'Moss & Mist', 'Sage, botanical silhouettes & soft pebble forms', '#d3d9c5', '#e6e8d6', '#f1f1e3', '#324d33', '#a34929', '#93a17c', '#30432d', '#57664b', 'light', '44% 56% 39% 61% / 59% 43% 57% 41%', 'Georgia, serif'],
  ['cosmic-drift', 'Cosmic Drift', 'Nebula clouds, orbit rings & violet light', '#141023', '#302044', '#20162f', '#ecd7ff', '#e1a8fa', '#8762a1', '#f4e8ff', '#c4add9', 'dark', '50%', 'system-ui, sans-serif'],
  ['jellybean', 'Jellybean', 'Cobalt, peach & unapologetically playful shapes', '#c4abe9', '#f6d0c6', '#ffe5d5', '#292b84', '#a32a44', '#9a749f', '#292359', '#665179', 'light', '46% 54% 58% 42% / 61% 43% 57% 39%', 'system-ui, sans-serif'],
  ['porcelain', 'Porcelain', 'Warm ivory ceramic & terracotta relief', '#e4d9ca', '#f4eadb', '#fff5e8', '#773d27', '#a44928', '#b9a18b', '#56382a', '#7e6452', 'light', '50%', 'Georgia, serif'],
  ['tape-archive', 'Tape Archive', 'Smoked cassette glass, cream keys & orange labels', '#201e1c', '#3c3830', '#282725', '#f7dfb3', '#ffb06a', '#827362', '#f4e7d1', '#c3b59e', 'dark', '12px', 'ui-monospace, monospace'],
  ['space-age', 'Space Age Stereo', 'Ivory enamel, teak & burnt-orange hi-fi', '#e3d2b7', '#f1e4c9', '#f9eed6', '#57351e', '#ad3d12', '#ad8b5d', '#4c301f', '#765d40', 'light', '50%', 'Georgia, serif'],
  ['jazz-after-hours', 'Jazz After Hours', 'Burgundy velvet, black lacquer & brass', '#160e12', '#321b24', '#201419', '#edce8a', '#e5b865', '#977343', '#f7e9cb', '#c7ad96', 'dark', '48% 48% 6% 6%', 'Georgia, serif'],
  ['tidepool', 'Tidepool', 'Sea glass, water-worn edges & sandy cream', '#b8d4cb', '#d6e7d8', '#e9f1e3', '#204c43', '#247164', '#729c8c', '#23473e', '#46665b', 'light', '58% 42% 52% 48% / 45% 57% 43% 55%', 'Georgia, serif'],
  ['art-nouveau', 'Art Nouveau', 'Emerald, champagne gold & curling floral metalwork', '#101d16', '#203d2b', '#14281c', '#f5d38b', '#e6b65c', '#a0834b', '#faeace', '#c4c19a', 'dark', '48% 48% 8% 8%', 'Georgia, serif'],
  ['kyoto', 'Kyoto Listening Room', 'Ash wood, washi paper & a vermilion seal', '#e3d4b9', '#f0e4c9', '#fbf1da', '#4a3b2e', '#a03420', '#b69b77', '#45382b', '#726048', 'light', '50%', 'Georgia, serif'],
  ['stained-glass', 'Stained Glass', 'Jewel glass, luminous curves & plum framing', '#241022', '#461e3a', '#2c1428', '#ffe3b1', '#f5bc63', '#b08061', '#fff0d8', '#d7b7ce', 'dark', '48% 48% 7% 7%', 'Georgia, serif'],
  ['midnight-diner', 'Midnight Diner', 'Cherry enamel, chrome rims & ivory jukebox keys', '#4b1014', '#8d2025', '#57181c', '#fff0c7', '#ffd37e', '#c7a880', '#fff0d8', '#edc6ae', 'dark', '48% 48% 8% 8%', 'Georgia, serif'],
  ['field-notes', 'Field Notes', 'Bookcloth, kraft paper & a well-traveled journal', '#c9b28c', '#e6d3ac', '#f5e7c9', '#4e432e', '#963d27', '#a38a61', '#443a29', '#66573e', 'light', '5px', 'Georgia, serif'],
  ['obsidian-gold', 'Obsidian & Gold', 'Volcanic stone with flowing gold inlays', '#111212', '#232524', '#191b1a', '#f1d18b', '#dfb457', '#9b8148', '#f6e9ce', '#bdb59d', 'dark', '62% 38% 55% 45% / 46% 54% 46% 54%', 'Georgia, serif'],
  ['aurora-glass', 'Aurora Glass', 'Frosted teal glass & ribbons of northern light', '#0c2325', '#1b4142', '#112e30', '#b8fae4', '#f4bdd5', '#5e9c95', '#e1fff4', '#aacfc8', 'dark', '50%', 'system-ui, sans-serif'],
  ['arcade-candy', 'Arcade Candy', 'Coral enamel, aqua bubbles & chunky candy keys', '#edbba7', '#ffddd0', '#fff0d9', '#15575d', '#b52c2b', '#b87560', '#553330', '#795852', 'light', '50%', 'system-ui, sans-serif'],
  ['saddle-sound', 'Saddle & Sound', 'Cognac leather, stitched contours & warm brass', '#301a10', '#6d3920', '#3d2418', '#ffdda0', '#edb65a', '#b8834a', '#fff0d5', '#e1bf97', 'dark', '50%', 'Georgia, serif'],
  ['clockwork', 'Clockwork', 'Bronze, smoky glass & a mechanical escapement', '#211d18', '#40372a', '#2b261e', '#f6d79a', '#dfad59', '#a48a59', '#fff0d2', '#cabc9e', 'dark', '50%', 'Georgia, serif'],
  ['desert-modern', 'Desert Modern', 'Sunbaked plaster, terracotta arches & ochre', '#d9ac91', '#ecc3a8', '#f8ddc4', '#6b3225', '#963c23', '#b87e60', '#5d3025', '#754633', 'light', '48% 48% 5% 5%', 'Georgia, serif'],
  ['cyanotype', 'Cyanotype', 'Prussian blue, fern silhouettes & contact-print edges', '#102d4b', '#17436b', '#102e50', '#e1f8ff', '#9dd7e9', '#749caf', '#f1fbff', '#b9d8e6', 'dark', '4px', 'Georgia, serif'],
  ['subway-signal', 'Subway Signal', 'Graphite switchgear, route lines & signal-orange keys', '#161c21', '#282f35', '#151b20', '#f4f5e8', '#ff974d', '#788187', '#f3f4ef', '#bbc5ca', 'dark', '6px', 'ui-monospace, monospace'],
  ['zellige-courtyard', 'Zellige Courtyard', 'Cobalt tilework, glazed saffron & warm limewash', '#e0d0b1', '#f3e7cc', '#fff7e4', '#193e63', '#8b411e', '#9a7e56', '#253d4c', '#525345', 'light', '22% 22% 9% 9%', 'Georgia, serif'],
  ['risograph', 'Risograph', 'Misregistered magenta, navy ink & halftone dots', '#edcfd3', '#ffe8df', '#fff4e9', '#23294f', '#8d2555', '#a76f7d', '#352b42', '#664859', 'light', '3px', 'ui-monospace, monospace'],
  ['polar-station', 'Polar Station', 'Ice blue, survey contours & rescue-orange trim', '#c3d7e1', '#e0eff4', '#f2fbff', '#153e56', '#943b20', '#7296a8', '#203e4a', '#48616d', 'light', '16px 2px 16px 2px', 'system-ui, sans-serif'],
  ['cherry-lacquer', 'Cherry Lacquer', 'Ox-blood gloss, vermilion highlights & inlaid blossoms', '#2c0d18', '#521828', '#310d1c', '#ffe5ca', '#ffab87', '#a46767', '#ffece0', '#e7bcb7', 'dark', '44% 44% 14% 14%', 'Georgia, serif'],
  ['acid-warehouse', 'Acid Warehouse', 'Concrete black, ultraviolet light & fluorescent lime', '#191724', '#282637', '#15131e', '#e5f98a', '#ddf86f', '#80739b', '#f1effa', '#c2b8d5', 'dark', '2px', 'ui-monospace, monospace'],
  ['honeycomb', 'Honeycomb', 'Amber wax, hexagonal cells & toasted honey', '#e4ba73', '#f7d88f', '#ffe9af', '#573415', '#763b17', '#b58a4c', '#4b351f', '#624822', 'light', '24%', 'Georgia, serif'],
  ['shortwave', 'Shortwave', 'Bakelite, brass dial marks & an amber tuning lamp', '#24221a', '#393426', '#24231a', '#ffe6a0', '#f9c36b', '#a39260', '#fff1cf', '#d6c7a2', 'dark', '16px 16px 5px 5px', 'ui-monospace, monospace'],
  ['poolside', 'Poolside', 'Aqua reflections, striped umbrellas & coral trim', '#a8d8d9', '#d2f2ea', '#effdf4', '#155156', '#a23542', '#629e9d', '#24434a', '#46636a', 'light', '27% 27% 46% 46%', 'system-ui, sans-serif'],
  ['ink-marble', 'Ink Marble', 'Sumi swirls and indigo veins on pale paper', '#d2d1dc', '#ece8ef', '#fbf8fa', '#403664', '#634584', '#998da7', '#3e354c', '#5d536b', 'light', '46% 38% 53% 43%', 'Georgia, serif'],
  ['fjord-ferry', 'Fjord Ferry', 'Navy steel, forest ridgelines & maritime yellow', '#102731', '#1c3a48', '#112732', '#e1f9ff', '#f8d36f', '#6f9bab', '#eaf6f6', '#b6d2da', 'dark', '50%', 'system-ui, sans-serif'],
  ['bakery-paper', 'Bakery Paper', 'Buttercream, berry gingham & scalloped edges', '#e8c8aa', '#f9e8cf', '#fff6df', '#672944', '#9b3654', '#a57b64', '#563744', '#674b46', 'light', '28%', 'Georgia, serif'],
  ['museum-brutal', 'Brutalist Gallery', 'Cast concrete, offset slabs & one cobalt accent', '#bfc4c4', '#dce1df', '#f3f5f1', '#203879', '#293e86', '#777f80', '#272e30', '#4b565a', 'light', '0px', 'system-ui, sans-serif'],
  ['opalescent', 'Opalescent', 'Milk glass, lilac refractions & chrome edges', '#dad3e6', '#f1eaf5', '#fcfcfe', '#4c3866', '#693b79', '#9f8ab1', '#40334e', '#5d4e69', 'light', '41% 55% 40% 53%', 'system-ui, sans-serif'],
  ['darkroom', 'Darkroom', 'Safelight red, film perforations & charcoal trays', '#221619', '#362329', '#24141c', '#ffe0d7', '#ff9a81', '#a46b69', '#fff0ea', '#d3b2b4', 'dark', '3px', 'ui-monospace, monospace'],
  ['cloud-atlas', 'Cloud Atlas', 'Powder-blue skies, cloud banks & weather-chart marks', '#c3d9ed', '#ddefef', '#f2f8fe', '#294764', '#344e86', '#7696b5', '#34445a', '#4c6277', 'light', '36% 36% 17% 17%', 'Georgia, serif'],
  ['copper-patina', 'Copper Patina', 'Verdigris blooms, hammered metal & exposed copper', '#193d36', '#28554b', '#153932', '#e9ffe6', '#f4bf94', '#77a386', '#f1fff0', '#c4dfca', 'dark', '18px 7px 22px 7px', 'Georgia, serif'],
  ['letterpress', 'Letterpress', 'Warm card stock, registration marks & plum ink', '#ddd1b7', '#f1e7cf', '#fdf6e4', '#552849', '#733054', '#9e876c', '#402f3e', '#61504d', 'light', '6px', 'Georgia, serif'],
  ['bioluminescent', 'Bioluminescent', 'Deep water, plankton trails & electric cyan', '#071f2b', '#102f42', '#081d2c', '#d7fbff', '#87f8d8', '#4d91a1', '#e7f8fd', '#b0d4dc', 'dark', '47% 53% 60% 40%', 'system-ui, sans-serif'],
  ['stadium-scoreboard', 'Stadium Scoreboard', 'Amber scoreboard LEDs, red game clock & recessed video board', '#1a1513', '#30231c', '#1b110d', '#ffc66d', '#ffb847', '#a47650', '#fff4db', '#cbc7ae', 'dark', '3px', 'ui-monospace, monospace'],
  ['pit-wall', 'Pit Wall', 'Carbon fiber, sector timing & a green pit-exit light', '#141221', '#272139', '#171425', '#e8ffbb', '#bafb71', '#9273b6', '#f1f5fa', '#b9c4d3', 'dark', '14px 3px 14px 3px', 'ui-monospace, monospace'],
  ['rink-control', 'Rink Control', 'Ice-white enamel, red and blue rink lines & a penalty clock', '#d0e4ef', '#edf7fb', '#fafcfc', '#1c4577', '#a62b3b', '#7b9db4', '#263e55', '#485c72', 'light', '26px', 'ui-monospace, monospace'],
  ['gridiron', 'Gridiron', 'Painted yard lines, end-zone stripes & goalpost yellow', '#10251f', '#224b39', '#102d24', '#f2ffe5', '#ffd358', '#83a780', '#f7f7e6', '#c4e2ce', 'dark', '5px', 'ui-monospace, monospace'],
  ['coachs-playbook', 'Coach’s Playbook', 'Dry-erase formations, red routes & sideline-blue keys', '#bfcfd8', '#e8eff2', '#f9fcfc', '#23416b', '#a33c36', '#869dab', '#263b4f', '#4a5f70', 'light', '4px', 'ui-monospace, monospace'],
  ['match-night', 'Match Night', 'Floodlit pitch, white touchlines & teal enamel', '#101928', '#1b3444', '#0b1e2a', '#c6fff2', '#76f0c9', '#5b969e', '#eaf8f8', '#afd0d6', 'dark', '18px 18px 7px 7px', 'system-ui, sans-serif'],
  ['the-terrace', 'The Terrace', 'Crimson knit, cream scarf stripes & stitched borders', '#d4bb9f', '#f5e7cf', '#fff4dc', '#781d31', '#912438', '#a87565', '#48222b', '#62443f', 'light', '8px 18px 8px 18px', 'Georgia, serif'],
  ['hardwood', 'Hardwood', 'Varnished maple, cobalt court paint & an arena-orange play key', '#d6b384', '#f1d4a4', '#fce6bf', '#244473', '#8d3d1a', '#aa8052', '#332c29', '#5b4738', 'light', '13px 13px 35px 35px', 'system-ui, sans-serif'],
  ['blacktop', 'Blacktop', 'Night asphalt, chalk arcs & electric-blue park lights', '#181b27', '#2a2c3a', '#151725', '#d9f9ff', '#95eaff', '#767da4', '#f6f3ff', '#ccc6df', 'dark', '2px 18px 3px 11px', 'ui-monospace, monospace'],
  ['bowling-alley', 'Bowling Alley', 'Varnished lanes, red aiming arrows & a black bowling-ball seek knob', '#dac3a2', '#f4d9a8', '#ffebc9', '#642622', '#8d2c29', '#9d744c', '#382a21', '#5f4634', 'light', '24px 24px 8px 8px', 'Georgia, serif'],
  ['weather-radar', 'Weather Radar', 'Navy radar console, range rings & green, amber and red storm echoes', '#0b1b2b', '#142d43', '#0d2032', '#c5ffe0', '#83eda9', '#5d8e9b', '#e5f9ed', '#b2d5cb', 'dark', '50%', 'ui-monospace, monospace'],
  ['laundromat', 'Laundromat', 'Seafoam enamel, chrome porthole & a red cycle timer', '#b8d3c4', '#d6ebd9', '#f5fae8', '#1c503f', '#8f332e', '#7a9e8b', '#244638', '#426353', 'light', '50%', 'ui-monospace, monospace'],
  ['ski-patrol', 'Ski Patrol', 'Rescue-red enamel, alpine contours & a cobalt chairlift route', '#c6d6d9', '#e4ebe3', '#faede1', '#254563', '#943534', '#8d9b99', '#2d414a', '#475c63', 'light', '19px 19px 6px 6px', 'ui-monospace, monospace'],
  ['pinball-backglass', 'Pinball Backglass', 'Hot-pink cabinet trim, chrome rails & luminous bumper keys', '#180f32', '#302050', '#1d123c', '#f5dcff', '#ffd26f', '#a27ac2', '#fff0ff', '#dcc9ee', 'dark', '7px 23px 7px 23px', 'system-ui, sans-serif'],
  ['baseball-scorebook', 'Baseball Scorebook', 'Cream scorecard stock, penciled diamonds & red grease-pencil marks', '#c7bb98', '#eee3c6', '#fbf3da', '#294c39', '#8c372d', '#978866', '#373c2d', '#565b46', 'light', '4px', 'Georgia, serif']
].map(([id, name, description, background, panel, screen, accent, secondary, border, text, muted, mode, artRadius, font]) => Object.freeze({
  id, name, description, background, panel, screen, accent, secondary, border, text, muted, mode, artRadius, font, pattern: 'signature', signature: true
}));
const THEMES = [...SIGNATURE_THEMES, ...CLASSIC_THEMES];

function themePreviewPath(edition, theme) {
  const revision = ["stadium-scoreboard", "pit-wall"].includes(theme.id) ? "?v=2" : "";
  return `skin-previews/${edition}/${theme.id}.jpg${revision}`;
}

function applyDecksonaTheme(root, theme) {
  const values = { background: theme.background, panel: theme.panel, screen: theme.screen, accent: theme.accent, secondary: theme.secondary, border: theme.border };
  for (const [key, value] of Object.entries(values)) {
    root.style.setProperty(`--skin-${key}`, value);
    root.style.setProperty(`--${key === 'background' ? 'bg' : key}`, value);
  }
  root.dataset.pattern = theme.pattern;
  root.dataset.skin = theme.signature ? theme.id : '';
  root.dataset.skinMode = theme.mode || 'dark';
  for (const [key, value] of Object.entries({ text: theme.text || '#e2eaea', muted: theme.muted || '#a2b9b1', 'art-radius': theme.artRadius || '0px', 'theme-font': theme.font || 'system-ui, sans-serif' })) root.style.setProperty(`--${key}`, value);
  const meta = root.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme.background;
  const preview = root.querySelector('#selectedThemePreview');
  if (preview) {
    preview.src = themePreviewPath(root.dataset.edition, theme);
    preview.alt = `${theme.name} player with sample album art, playback controls, and output selection`;
    root.querySelector('#selectedThemeLabel').textContent = `${theme.name} · enlarge preview`;
  }
}

function createDecksonaThemeCard(doc, theme, onSelect) {
  const button = doc.createElement('button');
  button.type = 'button'; button.className = 'theme-card';
  button.dataset.themeId = theme.id; button.dataset.pattern = theme.pattern;
  button.dataset.skin = theme.signature ? theme.id : '';
  button.title = theme.description; button.setAttribute('aria-pressed', 'false');
  for (const [key, value] of Object.entries({ panel: theme.panel, screen: theme.screen, accent: theme.accent, border: theme.border, secondary: theme.secondary })) button.style.setProperty(`--swatch-${key}`, value);
  button.style.setProperty('--preview-radius', theme.artRadius || '4px');
  const swatch = doc.createElement('img'); swatch.className = 'theme-player-preview';
  swatch.src = themePreviewPath(doc.documentElement.dataset.edition, theme);
  swatch.alt = `${theme.name} player preview`; swatch.loading = 'lazy'; swatch.decoding = 'async';
  swatch.width = 900; swatch.height = doc.documentElement.dataset.edition === 'web' ? 570 : 390;
  const name = doc.createElement('span'); name.className = 'theme-name'; name.textContent = theme.name;
  const detail = doc.createElement('span'); detail.className = 'theme-detail'; detail.textContent = theme.description;
  button.append(swatch, name, detail); button.addEventListener('click', () => onSelect(theme));
  return button;
}

if (typeof module !== 'undefined') module.exports = { PALETTES, OVERLAYS, CLASSIC_THEMES, SIGNATURE_THEMES, THEMES, applyDecksonaTheme };
if (typeof window !== 'undefined') {
  window.DECKSONA_THEMES = THEMES;
  window.DECKSONA_SKINS = { apply: applyDecksonaTheme, createCard: createDecksonaThemeCard };
}
