const nouns = [
    'Palace', 'Garden', 'Haven', 'Nest', 'Kitchen', 'Workshop', 'Studio',
    'Emporium', 'Depot', 'Station', 'Corner', 'Spot', 'Joint', 'Den',
    'Parlor', 'Lounge', 'Hub', 'Quarter', 'District', 'Plaza', 'Court',
    'Terrace', 'Pavilion', 'Gallery', 'Atelier', 'Bistro', 'Canteen',
    'Tavern', 'Inn', 'Lodge', 'Retreat', 'Sanctuary', 'Oasis', 'Grove',
    'Meadow', 'Valley', 'Peak', 'Summit', 'Cove', 'Bay', 'Harbor',
    'Port', 'Dock', 'Pier', 'Bridge', 'Gate', 'Arch', 'Tower', 'Castle',
    'Fortress', 'Citadel', 'Manor', 'Villa', 'Cottage', 'Cabin', 'Shack',
    'Boutique', 'Bazaar', 'Market', 'Exchange', 'Trading Post', 'Outpost',
    'Colony', 'Settlement', 'Village', 'Town', 'City', 'Metropolis',
    'Universe', 'Galaxy', 'Cosmos', 'World', 'Planet', 'Moon', 'Star',
    'Comet', 'Nebula', 'Constellation', 'Aurora', 'Eclipse', 'Horizon',
    'Sunrise', 'Sunset', 'Dawn', 'Dusk', 'Twilight', 'Midnight', 'Noon',
    'Journey', 'Voyage', 'Quest', 'Adventure', 'Expedition', 'Safari',
    'Odyssey', 'Pilgrimage', 'Trek', 'Trail', 'Path', 'Road', 'Highway',
    'Symphony', 'Melody', 'Harmony', 'Rhythm', 'Beat', 'Tempo', 'Note',
    'Verse', 'Chorus', 'Ballad', 'Sonnet', 'Poem', 'Tale', 'Saga',
    'Legend', 'Myth', 'Fable', 'Chronicle', 'Archive', 'Library',
    'Academy', 'Institute', 'School', 'University', 'College', 'Seminary',
    'Temple', 'Shrine', 'Chapel', 'Cathedral', 'Monastery', 'Abbey',
    'Grotto', 'Cave', 'Cavern', 'Hollow', 'Chamber', 'Vault', 'Cellar',
    'Attic', 'Loft', 'Penthouse', 'Suite', 'Room', 'Hall', 'Ballroom',
    'Arena', 'Stadium', 'Theater', 'Cinema', 'Opera', 'Amphitheater',
    'Coliseum', 'Forum', 'Agora', 'Square', 'Circle', 'Triangle',
    'Diamond', 'Pearl', 'Ruby', 'Emerald', 'Sapphire', 'Crystal',
    'Treasure', 'Jewel', 'Gem', 'Prize', 'Trophy', 'Crown', 'Throne',
    'Kingdom', 'Empire', 'Dynasty', 'Realm', 'Domain', 'Territory',
    'Province', 'State', 'Nation', 'Republic', 'Federation', 'Union',
    'Alliance', 'Guild', 'Society', 'Club', 'League', 'Association',
    'Foundation', 'Trust', 'Fund', 'Bank', 'Mint', 'Treasury', 'Coffers',
    'Factory', 'Mill', 'Forge', 'Foundry', 'Refinery', 'Laboratory',
    'Observatory', 'Planetarium', 'Museum', 'Exhibition', 'Showcase',
    'Display', 'Collection', 'Anthology', 'Compendium', 'Encyclopedia',
    'Almanac', 'Atlas', 'Map', 'Chart', 'Compass', 'Navigator', 'Guide',
    'Pioneer', 'Explorer', 'Voyager', 'Wanderer', 'Nomad', 'Traveler',
    'Merchant', 'Trader', 'Dealer', 'Broker', 'Agent', 'Ambassador',
    'Consul', 'Envoy', 'Delegate', 'Representative', 'Champion',
    'Master', 'Grandmaster', 'Sensei', 'Guru', 'Sage', 'Oracle',
    'Prophet', 'Seer', 'Mystic', 'Wizard', 'Sorcerer', 'Magician',
    'Alchemist', 'Enchanter', 'Conjurer', 'Illusionist', 'Prestidigitator',
    'Phoenix', 'Dragon', 'Unicorn', 'Griffin', 'Pegasus', 'Kraken',
    'Leviathan', 'Behemoth', 'Titan', 'Giant', 'Colossus', 'Monument',
    'Landmark', 'Beacon', 'Lighthouse', 'Signal', 'Banner', 'Flag',
    'Standard', 'Emblem', 'Symbol', 'Icon', 'Logo', 'Brand', 'Mark',
    'Signature', 'Seal', 'Stamp', 'Crest', 'Badge', 'Medal', 'Ribbon',
    'Stream', 'River', 'Creek', 'Brook', 'Falls', 'Cascade', 'Rapids',
    'Spring', 'Well', 'Fountain', 'Pool', 'Pond', 'Lake', 'Sea', 'Ocean',
    'Wave', 'Tide', 'Current', 'Flow', 'Drift', 'Float', 'Sail', 'Wind',
    'Breeze', 'Gale', 'Storm', 'Hurricane', 'Typhoon', 'Cyclone',
    'Tornado', 'Whirlwind', 'Vortex', 'Spiral', 'Helix', 'Coil', 'Loop',
    'Ring', 'Band', 'Chain', 'Link', 'Bond', 'Connection', 'Junction',
    'Crossing', 'Intersection', 'Fork', 'Split', 'Branch', 'Limb', 'Arm',
    'Wing', 'Feather', 'Scale', 'Shell', 'Armor', 'Shield', 'Sword',
    'Spear', 'Arrow', 'Bow', 'Quiver', 'Target', 'Bullseye', 'Goal',
    'Dream', 'Vision', 'Illusion', 'Mirage', 'Fantasy', 'Imagination',
    'Creation', 'Innovation', 'Invention', 'Discovery', 'Revolution',
    'Evolution', 'Transformation', 'Metamorphosis', 'Change', 'Shift',
    'Turn', 'Twist', 'Bend', 'Curve', 'Arc', 'Angle', 'Edge', 'Point',
    'Tip', 'Peak', 'Apex', 'Zenith', 'Pinnacle', 'Summit', 'Crest',
    'Ridge', 'Cliff', 'Bluff', 'Mesa', 'Plateau', 'Highland', 'Lowland',
    'Field', 'Plain', 'Prairie', 'Steppe', 'Savanna', 'Tundra', 'Desert',
    'Forest', 'Jungle', 'Rainforest', 'Woods', 'Thicket', 'Copse',
    'Orchard', 'Vineyard', 'Farm', 'Ranch', 'Estate', 'Plantation',
    'Homestead', 'Settlement', 'Outback', 'Frontier', 'Borderland',
    'Crossroads', 'Gateway', 'Portal', 'Doorway', 'Entrance', 'Exit',
    'Passage', 'Corridor', 'Hallway', 'Tunnel', 'Channel', 'Canal',
    'Pipeline', 'Network', 'Grid', 'Matrix', 'Web', 'Net', 'Mesh',
    'Fabric', 'Tapestry', 'Quilt', 'Pattern', 'Design', 'Blueprint',
    'Sketch', 'Draft', 'Outline', 'Framework', 'Structure', 'Foundation',
    'Cornerstone', 'Keystone', 'Capstone', 'Milestone', 'Benchmark',
    'Standard', 'Measure', 'Scale', 'Balance', 'Equilibrium', 'Harmony',
    'Symphony', 'Orchestra', 'Ensemble', 'Band', 'Choir', 'Chorus',
    'Echo', 'Resonance', 'Vibration', 'Pulse', 'Heartbeat', 'Rhythm',
    'Dance', 'Ballet', 'Waltz', 'Tango', 'Salsa', 'Jazz', 'Blues',
    'Rock', 'Pop', 'Classical', 'Opera', 'Musical', 'Performance',
    'Show', 'Spectacle', 'Display', 'Exhibition', 'Presentation',
    'Demonstration', 'Revelation', 'Unveiling', 'Premiere', 'Debut',
    'Opening', 'Launch', 'Release', 'Introduction', 'Welcome', 'Greeting',
    'Salutation', 'Hello', 'Goodbye', 'Farewell', 'Adieu', 'Departure',
    'Arrival', 'Return', 'Homecoming', 'Reunion', 'Gathering', 'Meeting',
    'Conference', 'Summit', 'Convention', 'Assembly', 'Congress',
    'Parliament', 'Senate', 'Council', 'Board', 'Committee', 'Panel',
    'Jury', 'Tribunal', 'Court', 'Justice', 'Law', 'Order', 'Rule',
    'Regulation', 'Code', 'Charter', 'Constitution', 'Treaty', 'Pact',
    'Agreement', 'Contract', 'Deal', 'Bargain', 'Trade', 'Exchange',
    'Swap', 'Switch', 'Change', 'Conversion', 'Translation', 'Interpretation'
];

let nameHistory = [];
const maxHistory = 10;

function generateName() {
    const randomNoun = nouns[Math.floor(Math.random() * nouns.length)];
    return `Dumpling ${randomNoun}`;
}

function updateDisplay(name) {
    const display = document.getElementById('generated-name');
    display.textContent = name;
    display.classList.add('active');
    
    setTimeout(() => {
        display.classList.remove('active');
    }, 500);
}

function addToHistory(name) {
    if (!nameHistory.includes(name)) {
        nameHistory.unshift(name);
        if (nameHistory.length > maxHistory) {
            nameHistory = nameHistory.slice(0, maxHistory);
        }
        updateHistoryDisplay();
    }
}

function updateHistoryDisplay() {
    const historyList = document.getElementById('history-list');
    historyList.innerHTML = '';
    
    nameHistory.forEach(name => {
        const li = document.createElement('li');
        li.textContent = name;
        historyList.appendChild(li);
    });
}

document.getElementById('generate-btn').addEventListener('click', () => {
    const newName = generateName();
    updateDisplay(newName);
    addToHistory(newName);
});

window.addEventListener('load', () => {
    const initialName = generateName();
    updateDisplay(initialName);
    addToHistory(initialName);
});