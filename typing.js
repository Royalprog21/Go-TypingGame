const wordCategories = {
  general: [
    'hello', 'world', 'typing', 'game', 'faster', 'focus', 'practice', 'coding', 'banana', 'orange',
    'grape', 'mango', 'winter', 'summer', 'spring', 'autumn', 'coffee', 'window', 'garden', 'planet',
    'mirror', 'pencil', 'rocket', 'castle', 'keyboard', 'adventure', 'backpack', 'notebook', 'calendar', 'mountain',
    'workmanship', 'sunshine', 'daydream', 'starlight', 'thunderstorm', 'friendship', 'imagination', 'celebration', 'breakfast', 'beautiful',
    'wonderful', 'spectacular', 'extraordinary', 'opportunity', 'determined', 'courageous', 'curious', 'brilliant', 'cheerful', 'reliable',
    'puzzle', 'mystery', 'riddle', 'challenge', 'question', 'answer', 'mistake', 'success', 'patience', 'memory',
    'strategy', 'quickly', 'quietly', 'carefully', 'suddenly', 'probably', 'definitely', 'different', 'difficult', 'favorite',
    'familiar', 'necessary', 'separate', 'embarrass', 'occurrence', 'privilege', 'recommend', 'beginning', 'believe', 'receive',
    'weird', 'accommodate', 'questionnaire', 'rhythm', 'queueing', 'conscientious', 'mischievous', 'maintenance', 'pronunciation', 'silhouette',
    'alphabet', 'vocabulary', 'knowledge', 'language', 'sentence', 'paragraph', 'punctuation', 'vacuum', 'through', 'thorough',
  ],
  nature: [
    'forest', 'breeze', 'thunder', 'glacier', 'canyon', 'desert', 'jungle', 'meadow', 'river', 'sunset',
    'pebble', 'flower', 'cactus', 'fossil', 'comet', 'island', 'valley', 'ocean', 'volcano', 'earthquake',
    'hurricane', 'tornado', 'blizzard', 'drought', 'monsoon', 'cyclone', 'avalanche', 'landslide', 'rainforest', 'grassland',
    'wetland', 'tundra', 'savanna', 'prairie', 'woodland', 'shrubland', 'coastline', 'peninsula', 'archipelago', 'sunrise',
    'daylight', 'twilight', 'aurora', 'eclipse', 'meteor', 'asteroid', 'nebula', 'galaxy', 'evergreen', 'deciduous',
    'coniferous', 'sequoia', 'baobab', 'mangrove', 'bamboo', 'wildflower', 'dandelion', 'sunflower', 'lavender', 'granite',
    'limestone', 'sandstone', 'obsidian', 'quartz', 'crystal', 'mineral', 'sediment', 'gemstone', 'atmosphere', 'stratosphere',
    'nitrogen', 'oxygen', 'biodiversity', 'photosynthesis', 'precipitation', 'evaporation', 'condensation', 'ecosystem', 'watershed', 'groundwater',
    'geothermal', 'continental', 'subterranean', 'environment', 'wilderness', 'vegetation', 'temperature', 'equatorial', 'hemisphere', 'topography',
    'rainstorm', 'snowflake', 'lightning', 'rainbow', 'rainfall', 'sandstorm', 'heatwave', 'floodplain', 'waterfall', 'moonstone',
  ],
  food: [
    'pizza', 'burger', 'waffle', 'noodle', 'muffin', 'pretzel', 'yogurt', 'sundae', 'lemon', 'cherry',
    'almond', 'ginger', 'papaya', 'carrot', 'turnip', 'biscuit', 'avocado', 'blueberry', 'raspberry', 'blackberry',
    'watermelon', 'pineapple', 'cantaloupe', 'clementine', 'pomegranate', 'strawberry', 'cranberry', 'grapefruit', 'tangerine', 'cucumber',
    'zucchini', 'eggplant', 'broccoli', 'cauliflower', 'asparagus', 'artichoke', 'spinach', 'cabbage', 'celery', 'radish',
    'potato', 'tomato', 'pumpkin', 'shallot', 'scallion', 'parsley', 'rosemary', 'cinnamon', 'turmeric', 'paprika',
    'chocolate', 'caramel', 'vanilla', 'marshmallow', 'cheesecake', 'croissant', 'pancake', 'doughnut', 'lasagna', 'spaghetti',
    'ravioli', 'dumpling', 'sandwich', 'omelette', 'casserole', 'bruschetta', 'guacamole', 'quesadilla', 'fettuccine', 'sourdough',
    'schnitzel', 'chutney', 'mayonnaise', 'vinaigrette', 'buttermilk', 'mascarpone', 'mozzarella', 'parmesan', 'cheddar', 'gorgonzola',
    'espresso', 'cappuccino', 'lemonade', 'smoothie', 'milkshake', 'sparkling', 'kombucha', 'chamomile', 'hibiscus', 'persimmon',
    'worcestershire', 'acai', 'goulash', 'charcuterie', 'confectionery', 'delicacy', 'fermentation', 'seasoning', 'ingredient', 'restaurant',
  ],
  technology: [
    'server', 'kernel', 'syntax', 'binary', 'output', 'vector', 'matrix', 'cipher', 'pixel', 'socket',
    'module', 'signal', 'buffer', 'cursor', 'script', 'deploy', 'database', 'algorithm', 'compiler', 'software',
    'hardware', 'firmware', 'protocol', 'firewall', 'password', 'encryption', 'processor', 'microchip', 'bandwidth', 'interface',
    'application', 'framework', 'repository', 'directory', 'document', 'spreadsheet', 'browser', 'internet', 'wireless', 'satellite',
    'robotics', 'automation', 'artificial', 'intelligence', 'technology', 'engineering', 'laboratory', 'experiment', 'discovery', 'research',
    'chemistry', 'biology', 'physics', 'astronomy', 'mathematics', 'geometry', 'equation', 'fraction', 'decimal', 'perimeter',
    'quadrilateral', 'parallelogram', 'thermodynamics', 'spectroscopy', 'metamorphosis', 'magnetism', 'electricity', 'electromagnetic', 'microscope', 'telescope',
    'chronological', 'calculation', 'hypothesis', 'observation', 'measurement', 'acceleration', 'gravitational', 'nanotechnology', 'molecule', 'chromosome',
    'experimenter', 'scientific', 'programming', 'javascript', 'typescript', 'iteration', 'debugging', 'asynchronous', 'concatenate', 'recursion',
    'authentication', 'authorization', 'configuration', 'compatibility', 'accessibility', 'virtualization', 'cybersecurity', 'cryptography', 'questionable', 'millennium',
  ],
  animals: [
    'falcon', 'jaguar', 'badger', 'walrus', 'parrot', 'turtle', 'rabbit', 'lizard', 'salmon', 'toucan',
    'ferret', 'wombat', 'iguana', 'coyote', 'condor', 'python', 'elephant', 'giraffe', 'kangaroo', 'alligator',
    'crocodile', 'chimpanzee', 'orangutan', 'rhinoceros', 'hippopotamus', 'porcupine', 'armadillo', 'chameleon', 'platypus', 'meerkat',
    'mongoose', 'hedgehog', 'porpoise', 'dolphin', 'manatee', 'narwhal', 'octopus', 'jellyfish', 'seahorse', 'starfish',
    'butterfly', 'dragonfly', 'grasshopper', 'caterpillar', 'ladybug', 'scorpion', 'tarantula', 'centipede', 'millipede', 'firefly',
    'penguin', 'ostrich', 'flamingo', 'peacock', 'woodpecker', 'hummingbird', 'kingfisher', 'albatross', 'bluejay', 'sparrow',
    'salamander', 'axolotl', 'newt', 'gecko', 'komodo', 'tortoise', 'anaconda', 'rattlesnake', 'copperhead', 'boa',
    'cheetah', 'leopard', 'panther', 'lynx', 'ocelot', 'hyena', 'serval', 'gazelle', 'antelope', 'wildebeest',
    'squirrel', 'chipmunk', 'hamster', 'dormouse', 'chinchilla', 'capybara', 'lemming', 'shrew', 'weasel', 'ermine',
    'aardvark', 'shoebill', 'hippocampus', 'wolverine', 'cockatoo', 'kookaburra', 'quokka', 'echidna', 'bandicoot', 'chrysalis',
  ],
  objectsAndPlaces: [
    'candle', 'bridge', 'jacket', 'bottle', 'basket', 'ladder', 'pillow', 'carpet', 'temple', 'market',
    'harbor', 'tunnel', 'museum', 'statue', 'trophy', 'lantern', 'compass', 'binoculars', 'suitcase', 'umbrella',
    'wardrobe', 'bookshelf', 'armchair', 'chandelier', 'refrigerator', 'microwave', 'dishwasher', 'thermometer', 'stethoscope', 'calculator',
    'scissors', 'screwdriver', 'wrench', 'hammer', 'wheelbarrow', 'lawnmower', 'flashlight', 'headphones', 'microphone', 'loudspeaker',
    'backyard', 'courtyard', 'playground', 'stadium', 'aquarium', 'planetarium', 'observatory', 'skyscraper', 'lighthouse', 'windmill',
    'cathedral', 'monastery', 'synagogue', 'mosque', 'library', 'bookstore', 'pharmacy', 'hospital', 'bakery', 'cafeteria',
    'airport', 'station', 'terminal', 'highway', 'roundabout', 'intersection', 'sidewalk', 'crosswalk', 'boulevard', 'avenue',
    'apartment', 'bungalow', 'cottage', 'mansion', 'penthouse', 'warehouse', 'workshop', 'greenhouse', 'barn', 'watchtower',
    'envelope', 'postcard', 'briefcase', 'typewriter', 'stapler', 'paperclip', 'flashdrive', 'smartphone', 'television', 'projector',
    'chessboard', 'kaleidoscope', 'bureaucracy', 'handkerchief', 'indispensable', 'miscellaneous', 'acquaintance', 'connoisseur', 'silversmith', 'archaeology',
  ],
};

const words = Object.values(wordCategories).flat();

const TARGET      = 20;
const EASY_WORD_COUNT   = 7;
const MEDIUM_WORD_COUNT = 8;
const BASE_DELAY  = 5500;
const MIN_DELAY   = 2500;
const DELAY_STEP  = 90;

const wordTiers = [
  words.filter(word => word.length <= 5),
  words.filter(word => word.length >= 6 && word.length <= 7),
  words.filter(word => word.length >= 8 && word.length <= 9),
];

const startBtn    = document.getElementById('generateButton');
const restartBtn  = document.getElementById('restartButton');
const pauseBtn    = document.getElementById('pauseButton');
const randomWord  = document.getElementById('randomWord');
const inputWord   = document.getElementById('inputWord');
const scoreEl     = document.getElementById('score');
const speedEl     = document.getElementById('speed');
const streakEl    = document.getElementById('streak');
const progressBar = document.getElementById('progress-bar');
const timerBar    = document.getElementById('timer-bar');
const overlay     = document.getElementById('overlay');
const overlayBtn  = document.getElementById('overlay-btn');
const overlayTitle= document.getElementById('overlay-title');
const overlayMsg  = document.getElementById('overlay-msg');
const overlayEmoji= document.getElementById('overlay-emoji');
const overlayStats= document.getElementById('overlay-stats');

let currentWord   = '';
let lastWord      = '';
let score         = 0;
let streak        = 0;
let baseDelay     = BASE_DELAY;
let isRunning     = false;
let isPaused      = false;
let wordTimerId   = null;
let warnTimerId   = null;
let dangerTimerId = null;
let pauseTimeLeft = 0;
let pauseStarted  = null;
let isWinOverlay  = false;

function getRandWord() {
  const tierIndex = score < EASY_WORD_COUNT ? 0 : score < EASY_WORD_COUNT + MEDIUM_WORD_COUNT ? 1 : 2;
  const pool = wordTiers[tierIndex];
  let w = lastWord;
  while (w === lastWord) w = pool[Math.floor(Math.random() * pool.length)];
  return w;
}

function updateHud() {
  scoreEl.textContent    = `${score} / ${TARGET}`;
  speedEl.textContent    = (BASE_DELAY / baseDelay).toFixed(1) + '×';
  const fireHtml = streak >= 3 ? ` <span class="fire">🔥</span>` : '';
  streakEl.innerHTML     = streak + fireHtml;
  progressBar.style.width = (score / TARGET * 100) + '%';
}

function startTimerBar() {
  clearTimeout(warnTimerId);
  clearTimeout(dangerTimerId);

  timerBar.style.transition = 'none';
  timerBar.style.width = '100%';
  timerBar.className = '';
  void timerBar.offsetWidth;

  timerBar.style.transition = `width ${baseDelay}ms linear`;
  timerBar.style.width = '0%';

  warnTimerId   = setTimeout(() => timerBar.className = 'warn',   baseDelay * 0.5);
  dangerTimerId = setTimeout(() => timerBar.className = 'danger', baseDelay * 0.75);
}

function showNewWord() {
  currentWord = getRandWord();
  lastWord    = currentWord;

  randomWord.className    = '';
  randomWord.textContent  = currentWord;
  inputWord.value         = '';
  inputWord.className     = '';
  inputWord.focus();

  startTimerBar();
  pauseStarted = Date.now();

  if (wordTimerId) clearTimeout(wordTimerId);
  wordTimerId = setTimeout(() => {
    if (!isRunning) return;
    streak = 0;
    updateHud();
    randomWord.textContent = 'Too slow — next word';
    randomWord.className   = 'timeout';
    setTimeout(showNewWord, 800);
  }, baseDelay);
}

function adjustDifficulty() {
  baseDelay = Math.max(MIN_DELAY, baseDelay - DELAY_STEP);
}

function showOverlay(won) {
  isWinOverlay = won;
  overlayEmoji.textContent = won ? '🎉' : '😅';
  overlayTitle.textContent = won ? 'Congratulations!' : 'Time\'s up!';
  overlayMsg.textContent   = won
    ? `You typed all ${TARGET} words! Click anywhere to close.`
    : `You got ${score} out of ${TARGET}.`;

  overlayStats.innerHTML = `
    <div class="ov-stat"><div class="val">${score}</div><div class="lbl">Score</div></div>
    <div class="ov-stat"><div class="val">${(BASE_DELAY / baseDelay).toFixed(1)}×</div><div class="lbl">Speed</div></div>
    <div class="ov-stat"><div class="val">${streak}</div><div class="lbl">Streak</div></div>
  `;

  overlay.classList.remove('hidden');
}

function endGame(won) {
  isRunning = false;
  clearTimeout(wordTimerId);
  clearTimeout(warnTimerId);
  clearTimeout(dangerTimerId);

  inputWord.disabled  = true;
  restartBtn.disabled = false;
  pauseBtn.disabled   = true;
  pauseBtn.classList.remove('active');
  startBtn.disabled   = false;
  startBtn.textContent = 'Get started';

  showOverlay(won);
}

function handleSubmit() {
  if (!isRunning) return;
  const typed = inputWord.value.trim();
  if (!typed) return;

  if (typed[0].toLowerCase() + typed.slice(1) === currentWord) {
    score++;
    streak++;
    adjustDifficulty();
    updateHud();

    randomWord.className = 'correct';
    clearTimeout(wordTimerId);

    if (score >= TARGET) {
      endGame(true);
      return;
    }

    setTimeout(showNewWord, 300);
  } else {
    streak = 0;
    updateHud();
    inputWord.className    = 'error';
    randomWord.className   = 'wrong';
    inputWord.value        = '';

    setTimeout(() => {
      inputWord.className  = '';
      randomWord.className = '';
      randomWord.textContent = currentWord;
    }, 450);
  }
}

function resetGame() {
  score     = 0;
  streak    = 0;
  baseDelay = BASE_DELAY;
  lastWord  = '';
  isPaused  = false;
  clearTimeout(wordTimerId);
  clearTimeout(warnTimerId);
  clearTimeout(dangerTimerId);
  inputWord.disabled  = false;
  restartBtn.disabled = true;
  pauseBtn.disabled   = true;
  pauseBtn.textContent = 'Pause';
  pauseBtn.classList.remove('active');
  overlay.classList.add('hidden');
  isWinOverlay = false;
  updateHud();
}

function startGame() {
  resetGame();
  isRunning = true;
  startBtn.textContent = 'Playing…';
  startBtn.disabled    = true;
  pauseBtn.disabled    = false;
  showNewWord();
}

function pauseGame() {
  if (!isRunning || isPaused) return;
  isPaused = true;

  // Record how much time was left on the word timer
  pauseTimeLeft = baseDelay - (Date.now() - pauseStarted);
  clearTimeout(wordTimerId);
  clearTimeout(warnTimerId);
  clearTimeout(dangerTimerId);

  // Freeze the timer bar visually
  const computedWidth = getComputedStyle(timerBar).width;
  timerBar.style.transition = 'none';
  timerBar.style.width = computedWidth;

  randomWord.classList.add('paused');
  inputWord.disabled = true;
  pauseBtn.textContent = 'Resume';
  pauseBtn.classList.add('active');
  restartBtn.disabled = false;
}

function resumeGame() {
  if (!isRunning || !isPaused) return;
  isPaused = false;

  randomWord.classList.remove('paused');
  inputWord.disabled = false;
  inputWord.focus();
  pauseBtn.textContent = 'Pause';
  pauseBtn.classList.remove('active');
  restartBtn.disabled = true;

  // Resume timer bar from where it left off
  const remaining = Math.max(0, pauseTimeLeft);
  timerBar.style.transition = `width ${remaining}ms linear`;
  timerBar.style.width = '0%';

  warnTimerId   = setTimeout(() => timerBar.className = 'warn',   remaining * 0.5);
  dangerTimerId = setTimeout(() => timerBar.className = 'danger', remaining * 0.75);

  wordTimerId = setTimeout(() => {
    if (!isRunning || isPaused) return;
    streak = 0;
    updateHud();
    randomWord.textContent = 'Too slow — next word';
    randomWord.className   = 'timeout';
    setTimeout(showNewWord, 800);
  }, remaining);
}

function togglePause() {
  if (isPaused) resumeGame();
  else pauseGame();
}

startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);
pauseBtn.addEventListener('click', togglePause);
overlayBtn.addEventListener('click', startGame);
document.addEventListener('click', () => {
  if (!isWinOverlay || overlay.classList.contains('hidden')) return;
  overlay.classList.add('hidden');
  isWinOverlay = false;
});

inputWord.addEventListener('keydown', e => {
  if (e.key === 'Enter') handleSubmit();
});

updateHud();
