// CAT4 Level C practice question bank.
// Each subtest has 20 questions. `answer` is the index into `options`.

export const SUBTESTS = {
  verbalClassification: {
    id: 'verbalClassification',
    name: 'Verbal Classification',
    battery: 'Verbal Reasoning',
    description: 'Pick the word that belongs with the three given words.',
    instructions:
      'Look at the three words. They all go together in some way. Pick the word from the choices that belongs with them.',
    questions: [
      { stem: ['apple', 'banana', 'grape'], options: ['carrot', 'orange', 'plate', 'knife', 'bread'], answer: 1 },
      { stem: ['table', 'chair', 'sofa'], options: ['plate', 'bed', 'window', 'floor', 'wall'], answer: 1 },
      { stem: ['hammer', 'saw', 'drill'], options: ['nail', 'wood', 'screwdriver', 'toolbox', 'paint'], answer: 2 },
      { stem: ['lion', 'tiger', 'leopard'], options: ['zebra', 'cheetah', 'elephant', 'giraffe', 'monkey'], answer: 1 },
      { stem: ['red', 'blue', 'green'], options: ['dark', 'light', 'yellow', 'bright', 'color'], answer: 2 },
      { stem: ['Monday', 'Wednesday', 'Friday'], options: ['weekend', 'Sunday', 'week', 'Tuesday', 'month'], answer: 3 },
      { stem: ['eye', 'ear', 'nose'], options: ['face', 'head', 'mouth', 'hair', 'neck'], answer: 2 },
      { stem: ['pencil', 'pen', 'crayon'], options: ['paper', 'eraser', 'marker', 'book', 'desk'], answer: 2 },
      { stem: ['car', 'bus', 'truck'], options: ['road', 'wheel', 'motorcycle', 'driver', 'garage'], answer: 2 },
      { stem: ['rose', 'tulip', 'daisy'], options: ['stem', 'leaf', 'lily', 'garden', 'soil'], answer: 2 },
      { stem: ['piano', 'guitar', 'drum'], options: ['music', 'song', 'violin', 'band', 'concert'], answer: 2 },
      { stem: ['square', 'circle', 'triangle'], options: ['shape', 'line', 'rectangle', 'corner', 'side'], answer: 2 },
      { stem: ['shirt', 'pants', 'jacket'], options: ['clothes', 'closet', 'dress', 'button', 'zipper'], answer: 2 },
      { stem: ['book', 'magazine', 'newspaper'], options: ['page', 'read', 'story', 'library', 'journal'], answer: 4 },
      { stem: ['doctor', 'nurse', 'dentist'], options: ['hospital', 'medicine', 'teacher', 'patient', 'vet'], answer: 4 },
      { stem: ['rain', 'snow', 'hail'], options: ['wind', 'sleet', 'cloud', 'sun', 'umbrella'], answer: 1 },
      { stem: ['copper', 'silver', 'gold'], options: ['jewel', 'metal', 'iron', 'coin', 'rock'], answer: 2 },
      { stem: ['oak', 'pine', 'maple'], options: ['leaf', 'forest', 'birch', 'branch', 'seed'], answer: 2 },
      { stem: ['salmon', 'tuna', 'shark'], options: ['ocean', 'fin', 'trout', 'water', 'scales'], answer: 2 },
      { stem: ['sparrow', 'eagle', 'robin'], options: ['nest', 'feather', 'wing', 'owl', 'fly'], answer: 3 }
    ]
  },

  verbalAnalogies: {
    id: 'verbalAnalogies',
    name: 'Verbal Analogies',
    battery: 'Verbal Reasoning',
    description: 'Complete the pair: A is to B as C is to ?',
    instructions:
      'The first two words go together in a certain way. Find the word that goes with the third word in the same way.',
    questions: [
      { stem: 'bird is to fly as fish is to ?', options: ['water', 'swim', 'scales', 'ocean', 'fin'], answer: 1 },
      { stem: 'hot is to cold as day is to ?', options: ['sun', 'morning', 'night', 'light', 'sky'], answer: 2 },
      { stem: 'puppy is to dog as kitten is to ?', options: ['pet', 'cat', 'mouse', 'fur', 'small'], answer: 1 },
      { stem: 'glove is to hand as sock is to ?', options: ['foot', 'shoe', 'leg', 'toe', 'cotton'], answer: 0 },
      { stem: 'book is to read as music is to ?', options: ['sing', 'listen', 'song', 'loud', 'note'], answer: 1 },
      { stem: 'pen is to write as scissors is to ?', options: ['sharp', 'paper', 'cut', 'tool', 'hand'], answer: 2 },
      { stem: 'wheel is to car as wing is to ?', options: ['bird', 'fly', 'sky', 'feather', 'air'], answer: 0 },
      { stem: 'happy is to sad as full is to ?', options: ['eat', 'plate', 'empty', 'big', 'food'], answer: 2 },
      { stem: 'tree is to forest as star is to ?', options: ['sky', 'night', 'galaxy', 'bright', 'moon'], answer: 2 },
      { stem: 'doctor is to hospital as teacher is to ?', options: ['student', 'book', 'school', 'class', 'learn'], answer: 2 },
      { stem: 'petal is to flower as leaf is to ?', options: ['green', 'tree', 'branch', 'plant', 'fall'], answer: 1 },
      { stem: 'chick is to hen as calf is to ?', options: ['baby', 'farm', 'milk', 'cow', 'animal'], answer: 3 },
      { stem: 'big is to large as tiny is to ?', options: ['small', 'little', 'huge', 'short', 'thin'], answer: 1 },
      { stem: 'ear is to hear as eye is to ?', options: ['blink', 'look', 'see', 'face', 'lash'], answer: 2 },
      { stem: 'hammer is to nail as key is to ?', options: ['door', 'lock', 'metal', 'open', 'ring'], answer: 1 },
      { stem: 'clock is to time as ruler is to ?', options: ['line', 'straight', 'length', 'wood', 'measure'], answer: 2 },
      { stem: 'frog is to pond as camel is to ?', options: ['sand', 'hump', 'desert', 'ride', 'water'], answer: 2 },
      { stem: 'start is to begin as finish is to ?', options: ['race', 'stop', 'end', 'last', 'win'], answer: 2 },
      { stem: 'ice is to cold as fire is to ?', options: ['smoke', 'burn', 'red', 'hot', 'flame'], answer: 3 },
      { stem: 'library is to books as garage is to ?', options: ['house', 'park', 'cars', 'door', 'key'], answer: 2 }
    ]
  },

  numberAnalogies: {
    id: 'numberAnalogies',
    name: 'Number Analogies',
    battery: 'Quantitative Reasoning',
    description: 'Find the rule that links each pair, then apply it to the last number.',
    instructions:
      'Two pairs of numbers follow a rule. Find the rule and use it to work out the missing number in the third pair.',
    questions: [
      { stem: '[2 → 4]   [4 → 8]   [6 → ?]', options: ['10', '11', '12', '14', '16'], answer: 2 },
      { stem: '[10 → 5]   [8 → 4]   [6 → ?]', options: ['2', '3', '4', '5', '6'], answer: 1 },
      { stem: '[1 → 3]   [2 → 6]   [3 → ?]', options: ['6', '7', '8', '9', '12'], answer: 3 },
      { stem: '[5 → 8]   [7 → 10]   [9 → ?]', options: ['11', '12', '13', '14', '15'], answer: 1 },
      { stem: '[20 → 10]   [16 → 8]   [12 → ?]', options: ['4', '5', '6', '7', '8'], answer: 2 },
      { stem: '[3 → 9]   [4 → 16]   [5 → ?]', options: ['20', '24', '25', '30', '35'], answer: 2 },
      { stem: '[10 → 7]   [8 → 5]   [6 → ?]', options: ['2', '3', '4', '5', '6'], answer: 1 },
      { stem: '[2 → 5]   [4 → 7]   [6 → ?]', options: ['8', '9', '10', '11', '12'], answer: 1 },
      { stem: '[1 → 4]   [2 → 5]   [3 → ?]', options: ['5', '6', '7', '8', '9'], answer: 1 },
      { stem: '[9 → 3]   [12 → 4]   [15 → ?]', options: ['3', '4', '5', '6', '7'], answer: 2 },
      { stem: '[4 → 12]   [5 → 15]   [6 → ?]', options: ['16', '17', '18', '20', '24'], answer: 2 },
      { stem: '[11 → 7]   [9 → 5]   [7 → ?]', options: ['2', '3', '4', '5', '6'], answer: 1 },
      { stem: '[2 → 8]   [3 → 12]   [4 → ?]', options: ['14', '15', '16', '18', '20'], answer: 2 },
      { stem: '[25 → 5]   [20 → 4]   [15 → ?]', options: ['2', '3', '4', '5', '6'], answer: 1 },
      { stem: '[6 → 13]   [8 → 15]   [10 → ?]', options: ['15', '16', '17', '18', '19'], answer: 2 },
      { stem: '[10 → 100]   [5 → 50]   [3 → ?]', options: ['13', '20', '30', '33', '40'], answer: 2 },
      { stem: '[14 → 7]   [10 → 5]   [8 → ?]', options: ['2', '3', '4', '5', '6'], answer: 2 },
      { stem: '[2 → 6]   [3 → 8]   [4 → ?]', options: ['8', '9', '10', '11', '12'], answer: 2 },
      { stem: '[1 → 2]   [3 → 6]   [5 → ?]', options: ['6', '7', '8', '9', '10'], answer: 4 },
      { stem: '[100 → 50]   [60 → 30]   [40 → ?]', options: ['10', '15', '20', '25', '30'], answer: 2 }
    ]
  },

  numberSeries: {
    id: 'numberSeries',
    name: 'Number Series',
    battery: 'Quantitative Reasoning',
    description: 'Find the next number in the sequence.',
    instructions:
      'Look at the numbers and find the pattern. Pick the number that should come next.',
    questions: [
      { stem: '2, 4, 6, 8, ?', options: ['9', '10', '11', '12', '14'], answer: 1 },
      { stem: '1, 3, 5, 7, ?', options: ['8', '9', '10', '11', '13'], answer: 1 },
      { stem: '5, 10, 15, 20, ?', options: ['22', '24', '25', '26', '30'], answer: 2 },
      { stem: '2, 4, 8, 16, ?', options: ['18', '24', '30', '32', '34'], answer: 3 },
      { stem: '1, 4, 9, 16, ?', options: ['20', '22', '24', '25', '36'], answer: 3 },
      { stem: '20, 18, 16, 14, ?', options: ['10', '11', '12', '13', '15'], answer: 2 },
      { stem: '3, 6, 9, 12, ?', options: ['13', '14', '15', '16', '18'], answer: 2 },
      { stem: '1, 2, 4, 7, 11, ?', options: ['13', '14', '15', '16', '17'], answer: 3 },
      { stem: '100, 90, 80, 70, ?', options: ['50', '55', '60', '65', '75'], answer: 2 },
      { stem: '2, 3, 5, 8, 12, ?', options: ['15', '16', '17', '18', '20'], answer: 2 },
      { stem: '1, 1, 2, 3, 5, ?', options: ['6', '7', '8', '9', '10'], answer: 2 },
      { stem: '10, 20, 40, 80, ?', options: ['100', '120', '140', '160', '200'], answer: 3 },
      { stem: '50, 45, 40, 35, ?', options: ['25', '28', '30', '32', '33'], answer: 2 },
      { stem: '1, 4, 7, 10, ?', options: ['11', '12', '13', '14', '15'], answer: 2 },
      { stem: '2, 6, 12, 20, ?', options: ['24', '26', '28', '30', '32'], answer: 3 },
      { stem: '81, 27, 9, 3, ?', options: ['0', '1', '2', '3', '6'], answer: 1 },
      { stem: '1, 8, 27, 64, ?', options: ['81', '100', '125', '128', '144'], answer: 2 },
      { stem: '15, 13, 11, 9, ?', options: ['5', '6', '7', '8', '10'], answer: 2 },
      { stem: '2, 5, 10, 17, ?', options: ['22', '24', '25', '26', '28'], answer: 3 },
      { stem: '6, 12, 24, 48, ?', options: ['72', '84', '96', '108', '120'], answer: 2 }
    ]
  }
}

export const SUBTEST_ORDER = [
  'verbalClassification',
  'verbalAnalogies',
  'numberAnalogies',
  'numberSeries'
]
