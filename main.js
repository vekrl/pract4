// Логіка зміни зображення при кліку
let myImage = document.querySelector('img');

myImage.onclick = function() {
    let mySrc = myImage.getAttribute('src');
    // Якщо зараз перша картинка — міняємо на другу, і навпаки
    if(mySrc === 'firefox-icon.png') {
      myImage.setAttribute('src', 'firefox2.png');
    } else {
      myImage.setAttribute('src', 'firefox-icon.png');
    }
}

// Логіка вітання та збереження імені
let myButton = document.querySelector('button');
let myHeading = document.querySelector('h1');

function setUserName() {
  let myName = prompt('Будь ласка, введіть ваше ім’я.');
  if(!myName) {
    setUserName();
  } else {
    localStorage.setItem('name', myName);
    myHeading.textContent = 'Mozilla є крутою, ' + myName;
  }
}

if(!localStorage.getItem('name')) {
  setUserName();
} else {
  let storedName = localStorage.getItem('name');
  myHeading.textContent = 'Mozilla є крутою, ' + storedName;
}

myButton.onclick = function() {
  setUserName();
}