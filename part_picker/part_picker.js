let target = document.getElementsByClassName("card");
let results = {
    "Brain"  : "The skull provides a natural DR of 2 in addition to any armor or toughness. After the skull's DR is subtracted any hit does 4x basic damage. Victim is stunned on hits over HT/3, knocked out if over HT/2.",
    "Head"   : "No DR; no special damage to results, but critical hits go to Critical Head Blow Table.",
    "Shield" : "Damage over HT/2 cripples arm. Excess damage is lost.",
    "Hand"   : "Damage over HT/3 cripples hand. Excess damage is lost.",
    "Weapon" : "Damage over HT/2 cripples arm. Excess damage is lost.",
    "Body"   : "No special results",
    "Leg"    : "Damage over HT/2 cripples leg. Excess damage is lost.",
    "Foot"   : "Damage over HT/3 cripples foot. Excess damage is lost.",
    "Vitals" : "Impaling weapons that penetrate armor do 3x damange, not 2x. Any crushing blow to the vitals requires the victim to roll against HT to avoid knockout."
}


function delay(time) {
  return new Promise(resolve => setTimeout(resolve, time));
}


function dice_roller(len, count=1) {
    let result = null;
    for (let i = 0; i < count; i++) {
        let roll = Math.ceil(Math.random() * len);
        result = result + roll;
    }
    return result;
}


function part_picker() {
    let result = dice_roller(6,3);
    let part = null;
    switch (true) {
        case (result <=  4): { part = 'Brain';      break }
        case (result <=  5): { part = 'Head';       break }
        case (result <=  6): { part = 'Shield';     break }
        case (result <=  7): {
            if (dice_roller(2) == 1) {
                               part = 'Right Hand'; break }
            else {
                               part = 'Left Hand';  break }
        }
        case (result <=  8): { part = 'Weapon';     break }
        case (result <= 11): { part = 'Body';       break }
        case (result <= 12): { part = 'Far Leg';    break }
        case (result <= 14): { part = 'Near Leg';   break }
        case (result <= 16): {
            if (dice_roller(2) == 1) {
                               part = 'Right Foot'; break }
            else {
                               part = 'Left Foot';  break }
        }
        case (result <= 18): { part = 'Vitals';     break }
    }
    for (let i = 0; i < Object.keys(results).length; i++) {
        if ( part.includes(Object.keys(results)[i]) ) {
            console.log(part + ": " + results[Object.keys(results)[i]])
            return [ part, results[Object.keys(results)[i]]]
        }
    }
}

async function roll_part() {
    let result = part_picker();
    if (result != null) {
        target[0].style.opacity = '0';
        await delay(750);
    }
    document.getElementById("result").innerHTML = result[0];
    document.getElementById("flavor").innerHTML = result[1];
    target[0].style.opacity = '1';
    return result
}

let color_variables = [
    "--mainBgColor",
    "--cardBgColor",
    "--cardBorderColor",
    "--cardFontColor",
    "--headerBorderColor",
    "--headerFontColor"
]

window.addEventListener('load',function(){
    /* This block is meant to tie color pickers directly to the CSS variables
    /* above it. It creates the picker and then the corresponding event
    /* listener which changes the page CSS. */
    let parent = document.getElementById('pickers');
    /* The 5 lines below manually add a picker, and work as expected. */
    parent.innerHTML = "<input type=color id='--mainBgColor' />"
    let picker = document.getElementById("--mainBgColor");
    picker.addEventListener("input", (event) => {
        document.documentElement.style.setProperty("--mainBgColor", event.target.value);
    });
    /* The 8 lines before do the same thing, but looping through
    /* color_variables. This doesn't throw any errors, makes all of the
    /* pickers, and does not correctly link them. */
    /* let pickers = []
    for (let i = 0; i < color_variables.length; i++) {
        parent.innerHTML = parent.innerHTML + "<input type=color id='" + color_variables[i] + "' />"
        pickers.push(document.getElementById(color_variables[i]));
        pickers[i].addEventListener("input", (event) => {
            document.documentElement.style.setProperty(color_variables[i], event.target.value);
        });
    }; */
})

/*
    --mainBgColor: white;
    --cardBgColor: lightblue;
    --cardBorderColor: black;
    --cardFontColor: black;
    --headerBorderColor: black;
    --headerFontColor: black;
  }


/* document.documentElement.style.setProperty("--cardFontColor", "green");  */
