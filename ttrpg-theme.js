let color_variables = [
    ['--themeBg', 'Background', 'white'],
    ['--themeFg', 'Foreground', 'black'],
    ['--themeAc', 'Accent', 'orange'],
    ['--themeNu', 'Neutral', 'lightblue'],
    ['--themeBa', 'Negative', 'lightcoral'],
    ['--themeGo', 'Positive', 'lightgreen']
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
    container = document.createElement('div')
    header = document.createElement('h2')
    header.innerHTML = 'Theme'
    paragraph = document.createElement('p')
    paragraph.setAttribute('id', 'pickers')
    container.appendChild(header)
    container.appendChild(paragraph)
    document.body.appendChild(container)
    let parent = document.getElementById('pickers');
    let rootStyles = getComputedStyle(document.documentElement);
    let pickers = [];
    for (let i = 0; i < color_variables.length; i++) {
        let new_input = document.createElement('input')
        if (getCookie(color_variables[i][0])) {
            in_value = getCookie(color_variables[i][0])
            document.documentElement.style.setProperty(color_variables[i][0], in_value)
        } else {
            in_value = rootStyles.getPropertyValue(color_variables[i][0])
            document.documentElement.style.setProperty(color_variables[i][0], color_variables[i][2])
        }
        new_input.setAttribute('type', 'color')
        new_input.setAttribute('id', color_variables[i][0])
        new_input.setAttribute('value', in_value)
        parent.appendChild(new_input)
        label = document.createElement('label')
        label.innerHTML = color_variables[i][1]
        parent.append(label)
        parent.append(document.createElement('br'))
        pickers.push(document.getElementById(color_variables[i][0]));
        pickers[i].addEventListener("input", (event) => {
            document.documentElement.style.setProperty(color_variables[i][0], event.target.value)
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
        c_value = document.getElementById(color_variables[i][0]).value
        setCookie(color_variables[i][0], c_value, 3650)
    }
}


async function reset_theme() {
    for (let i = 0; i < color_variables.length; i++) {
        cookieStore.delete(color_variables[i][0])
    }
}
