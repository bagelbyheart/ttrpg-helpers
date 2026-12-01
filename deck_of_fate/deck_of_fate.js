let result = null;
let previous = '';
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
    'color': 'lightcoral',
    'short': 'Awful',
    'text': [ "Sometimes everything comes crashing down"],
    'photo': []
  },
  '-3': {
    'color': 'lightcoral',
    'short': 'Terrible',
    'text': [
      "The important thing is to get back up",
      "Look, I have other skills"
    ],
    'photo': []
  },
  '-2': {
    'color': 'lightcoral',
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
    'color': 'lightblue',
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
    'color': 'lightblue',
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
    'color': 'lightblue',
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
    'color': 'lightgreen',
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
    'color': 'lightgreen',
    'short': "Good",
    'text': [
      "I can stand on the head of a pin as well",
      "JACKPOT!"
    ],
    'photo': []
  },
  '4': {
    'color': 'lightgreen',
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

async function fullRoll() {
  let rolls = [fudgeRoll(),fudgeRoll(),fudgeRoll(),fudgeRoll()];
  if (result != null) {
    previous = result + "<br />" + previous;
    result = 0;
    target[0].style.opacity = '0';
    await delay(750);
  }
  for (let i = 0; i < rolls.length; i++) {
    let roll = rolls[i];
    result = result + roll;
  }
  document.getElementById("result").innerHTML = result;
  if (results[result]['text'].length > 0){
	  out_text = results[result]['text'][randKey(results[result]['text'].length)];
  } else {
	  out_text = results[result]['short'];
  }
  document.getElementById("flavor").innerHTML = out_text;
  document.getElementById("previous").innerHTML = previous;
  target[0].style.opacity = '1';
  target[0].style.background = results[result]['color'];
}



let color_variables = [
    "--mainBgColor",
    "--cardBgColor",
    "--mainTextColor",
    "--cardBorderColor",
    "--cardFontColor",
    "--headerBorderColor",
    "--headerFontColor"
]


function setCookie(name,value,days) {
    var expires = "";
    if (days) {
        var date = new Date();
        date.setTime(date.getTime() + (days*24*60*60*1000));
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (value || "")  + expires + "; path=/";
}


function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
}


window.addEventListener('load',function(){
    /* This block is meant to tie color pickers directly to the CSS variables
    /* above it. It creates the picker and then the corresponding event
    /* listener which changes the page CSS. */
    let parent = document.getElementById('pickers');
    let rootStyles = getComputedStyle(document.documentElement);
    let pickers = [];
    for (let i = 0; i < color_variables.length; i++) {
        let new_input = document.createElement('input')
        if (getCookie(color_variables[i])) {
            in_value = getCookie(color_variables[i])
            document.documentElement.style.setProperty(color_variables[i], in_value)
        } else {
            in_value = rootStyles.getPropertyValue(color_variables[i])
        }
        new_input.setAttribute('type', 'color')
        new_input.setAttribute('id', color_variables[i])
        new_input.setAttribute('value', in_value)
        parent.appendChild(new_input)
        pickers.push(document.getElementById(color_variables[i]));
        pickers[i].addEventListener("input", (event) => {
            document.documentElement.style.setProperty(color_variables[i], event.target.value)
        });
    };
    let save_button = document.createElement('input')
    save_button.setAttribute('type', 'button')
    save_button.setAttribute('value', 'save')
    save_button.setAttribute('onclick', 'save_theme()')
    parent.appendChild(save_button)
    let reset_button = document.createElement('input')
    reset_button.setAttribute('type', 'button')
    reset_button.setAttribute('value', 'reset')
    reset_button.setAttribute('onclick', 'reset_theme()')
    parent.appendChild(reset_button)
})


async function save_theme() {
    for (let i = 0; i < color_variables.length; i++) {
        c_value = document.getElementById(color_variables[i]).value
        setCookie(color_variables[i], c_value, 3650)
    }
}


async function reset_theme() {
    for (let i = 0; i < color_variables.length; i++) {
        cookieStore.delete(color_variables[i])
    }
}
