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


function httpGet(theUrl)
{
    var xmlHttp = new XMLHttpRequest();
    xmlHttp.open( "GET", theUrl, false ); // false for synchronous request
    try {
      xmlHttp.send( null );
      return xmlHttp.responseText;
    } catch (e) {
      return null
    }
}


function change_font(font_name) {
      url_string = "https://fonts.googleapis.com/css?family=" + font_name
      if (httpGet(url_string)) {
            import_string = "@import url('" + url_string + "');"
            new_font = document.createElement('style')
            new_font.innerHTML = import_string
            document.head.appendChild(new_font)
            document.documentElement.style.setProperty('--themeFont', "'" + font_name + "'")
      } else {
            console.log('unable to download font from fonts.google.com')
            document.documentElement.style.setProperty('--themeFont', "'" + font_name + "'")
      }
}


async function theme_font() {
    new_font = document.getElementById('--themeFont').value
    change_font(new_font)
}


async function theme_size() {
    new_size = document.getElementById('--themeSize').value
    document.documentElement.style.setProperty('--themeSize', new_size)
}


async function change_size(amount) {
    elements = document.getElementsByTagName('*')
    p_elements = []
    for (i=0; i < elements.length; i++) {
        element = elements[i]
        if (element.tagName == "HTML") {
            console.log('skipping html')
        } else if (element.tagName == "BODY") {
            console.log('skipping body')
        } else {
            current_size = window.getComputedStyle(element)['fontSize'].slice(0, -2)
            new_size = current_size * amount
            p_elements.push([element, new_size])
        }
    }
    for (i=0; i < p_elements.length; i++) {
        p_elements[i][0].style.setProperty('font-size', p_elements[i][1] + 'px')
    }
}


async function change_size(size) {
    document.documentElement.style.setProperty('--themeSize', size)
}


window.addEventListener('load',function(){
    // This block is meant to tie color pickers directly to the CSS variables
    // above it. It creates the picker and then the corresponding event
    // listener which changes the page CSS.
    container = document.createElement('div')
    header = document.createElement('h2')
    header.innerHTML = '<span id="picker_toggle" onclick="toggle_pickers()">v</span> Theme'
    paragraph = document.createElement('p')
    paragraph.setAttribute('id', 'pickers')
    container.appendChild(header)
    container.appendChild(paragraph)
    document.body.appendChild(container)
    let parent = document.getElementById('pickers');
        if (getCookie('--showTheme')) {
        in_value = getCookie('--showTheme')
        parent.style.setProperty('display', in_value)
        if (in_value === 'none') {
            p_button = document.getElementById('picker_toggle')
            p_button.innerHTML = '>'
        }
    }
    let rootStyles = getComputedStyle(document.documentElement);
    set_theme()
    var theme = document.documentElement.getAttribute('style').split(';')
    theme.pop()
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
    let font_input = document.createElement('input')
    if (getCookie('--themeFont')) {
        in_value = getCookie('--themeFont')
        document.documentElement.style.setProperty('--themeFont', in_value)
    } else {
        in_value = rootStyles.getPropertyValue('--themeFont')
        document.documentElement.style.setProperty('--themeFont', in_value)
    }
    font_input.setAttribute('id', '--themeFont')
    font_input.setAttribute('value', in_value)
    parent.appendChild(font_input)
    let font_button = document.createElement('input')
    font_button.setAttribute('type', 'button')
    font_button.setAttribute('value', 'set font')
    font_button.setAttribute('onclick', 'theme_font()')
    parent.appendChild(font_button)
    theme_font()
    parent.append(document.createElement('br'))
    let size_input = document.createElement('input')
    if (getCookie('--themeSize')) {
        in_value = getCookie('--themeSize')
        document.documentElement.style.setProperty('--themeSize', in_value)
    } else {
        in_value = rootStyles.getPropertyValue('--themeSize')
        document.documentElement.style.setProperty('--themeSize', in_value)
    }
    size_input.setAttribute('id', '--themeSize')
    size_input.setAttribute('value', in_value)
    parent.appendChild(size_input)
    let size_button = document.createElement('input')
    size_button.setAttribute('type', 'button')
    size_button.setAttribute('value', 'set size')
    size_button.setAttribute('onclick', 'theme_size()')
    parent.appendChild(size_button)
    parent.append(document.createElement('br'))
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
    c_value = document.getElementById('--themeFont').value
    setCookie('--themeFont', c_value, 3650)
    c_value = document.getElementById('--themeSize').value
    setCookie('--themeSize', c_value, 3650)
}


async function reset_theme() {
    for (let i = 0; i < color_variables.length; i++) {
        cookieStore.delete(color_variables[i][0])
    }
    cookieStore.delete('--themeFont')
    cookieStore.delete('--themeSize')
}


async function save_theme() {
    localStorage.setItem('--fullTheme', document.documentElement.getAttribute('style'))
}


async function reset_theme() {
    localStorage.removeItem('--fullTheme')
}


async function set_theme() {
    document.documentElement.setAttribute('style', localStorage.getItem('--fullTheme'))
    change_font(document.documentElement.style.getPropertyValue('--themeFont').replaceAll("'",""))
}


async function toggle_pickers() {
    p_display = getComputedStyle(pickers).display
    p_button = document.getElementById('picker_toggle')
    if (p_display != 'none') {
        pickers.style['display'] = 'none'
        setCookie('--showTheme', 'none', 3650)
        p_button.innerHTML = '>'
    } else {
        pickers.style['display'] = 'block'
        setCookie('--showTheme', 'block', 3650)
        p_button.innerHTML = 'v'
    }
}