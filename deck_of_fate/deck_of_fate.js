let result = null;
let previous = [];
let out_text = '';
let target = document.getElementsByClassName("card");

/*
Breakdown of flavor text (and colors):
RED
-4 = 1  # Done
-3 = 2  # Done
-2 = 4  # Done
BLUE
-1 = 8  # 6/8
0  = 16 # 7/16
+1 = 8  # 5/8
GREEN
+2 = 4  # Done
+3 = 2  # Done
+4 = 1  # Done
*/

let results = {
  '-4': {
    'color': 'var(--themeBa)',
    'short': 'Awful',
    'text': [ "Sometimes everything comes crashing down"],
    'photo': []
  },
  '-3': {
    'color': 'var(--themeBa)',
    'short': 'Terrible',
    'text': [
      "The important thing is to get back up",
      "Look, I have other skills"
    ],
    'photo': []
  },
  '-2': {
    'color': 'var(--themeBa)',
    'short': "Bad",
    'text': [
      "Oof, that looks like it hurts",
      "You know what they say; try, try again",
      "Gotta break a few eggs to make an omlette",
      "Ugh, I just woke up"
    ],
    'photo': []
  },
  '-1': {
    'color': 'var(--themeNu)',
    'short': 'Poor',
    'text': [
      "Getting there",
      "So close",
      "We all stumble sometimes",
      "Eh, better luck next time",
      "That's not a ... good ... sound",
      "Watch your step!"
    ],
    'photo': []
  },
  '0': {
    'color': 'var(--themeNu)',
    'short': "Mediocre",
    'text': [
      "There is a zen in the middle",
      "Skill is the only thing that matters",
      "Sometimes things are just what they are",
      "The rest is up to you",
      "There is no fate but that which we make for ourselves",
      "A perfect point of balance - a fulcrum",
      "Only the fortunate speak well of destiny, the rest of us make our own way"
    ],
    'photo': []
  },
  '1': {
    'color': 'var(--themeNu)',
    'short': 'Average',
    'text': [
      "One step after another; that's how you get someplace",
      "Brick by brick, day by day, we build the world",
      "Life is all about the little silver linings",
      "A little pebble still makes big ripples",
      "Like little pieces falling into place"
    ],
    'photo': []
  },
  '2': {
    'color': 'var(--themeGo)',
    'short': 'Fair',
    'text': [
      "Practice makes perfect ya know",
      "Not everything requires a genius",
      "It ain't no thing",
      "I wake up like this"
    ],
    'photo': []
  },
  '3': {
    'color': 'var(--themeGo)',
    'short': "Good",
    'text': [
      "I can stand on the head of a pin as well",
      "JACKPOT!"
    ],
    'photo': []
  },
  '4': {
    'color': 'var(--themeGo)',
    'short': "Great",
    'text': [ "Throughout Heaven and Earth, I alone am the honored one"],
    'photo': []
  }
}


function delay(time) {
  return new Promise(resolve => setTimeout(resolve, time));
}

function randKey(len) {
  return Math.floor( Math.random() * len)
}

function fudgeRoll() {
  return Math.floor( Math.random() * 3) - 1
}

function build_previous() {
  if (previous.length >= 6) {
    previous.shift()
    build_previous()
  } else {
    var target = document.getElementById('previous')
    previous_table = document.createElement('table')
    previous_table.setAttribute('id', 'previous_table')
    previous_table.innerHTML = '<tr><th>Result</th><th>Flavor</th></tr>'
    for (let i=previous.length-1; i >= 0; i--) {
      var previous_row = document.createElement('tr')
      console.log(i)
      previous_row.innerHTML = '<td>' + previous[i][0] + "</td><td>" + previous[i][1] + "</td>"
      previous_table.getElementsByTagName('tbody')[0].appendChild(previous_row)
    }
    if (document.getElementById('previous_table')) {
      target.removeChild(document.getElementById('previous_table'))
    }
    target.appendChild(previous_table)
  }
}

async function fullRoll() {
  let rolls = [fudgeRoll(),fudgeRoll(),fudgeRoll(),fudgeRoll()];
  if (result != null) {
    //build_previous()
    previous.push([print_result, out_text])
    //previous = "<tr><td>" + print_result + "</td><td>" + out_text + "</td></tr>" + previous
    result = 0;
    target[0].style.opacity = '0';
    await delay(750);
  }
  for (let i = 0; i < rolls.length; i++) {
    let roll = rolls[i];
    result = result + roll;
  }
  if (results[result]['text'].length > 0){
	  out_text = results[result]['text'][randKey(results[result]['text'].length)];
  } else {
	  out_text = results[result]['short'];
  }
  if (result > 0 ) { print_result = "+" + result }
  else if (result === 0 ) { print_result = "~" + result }
  else { print_result = result }
  document.getElementById("result").innerHTML = print_result;
  document.getElementById("flavor").innerHTML = out_text;
  build_previous()
  //document.getElementById("previous").appendChild = previous;
  target[0].style.opacity = '1';
  target[0].style.background = results[result]['color'];
}
