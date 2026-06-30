const words = ["DEVELOP","REPLACE","DESKTOP","MONITOR","ELEMENT","QWERTYU"]
let secretWord = ""
let guessedLetters = [];
let wrongAttempts = 0;
let maxAttempts = 7;
let wins = 0;
let losses = 0;

const scorediv = document.createElement('div')
scorediv.id = "score-board"
document.body.appendChild(scorediv);

const hangmanImage = document.createElement('img')
hangmanImage.id = "Hangman_image"
hangmanImage.src = `./assets/0.jpg`
document.body.appendChild(hangmanImage)

const displaydiv = document.createElement('div')
displaydiv.id = "display";
document.body.appendChild(displaydiv)

const keyboard_div = document.createElement('div')
keyboard_div.id = "keyboard";
document.body.appendChild(keyboard_div)

const messageDiv = document.createElement('div')
messageDiv.id = "message"
document.body.appendChild(messageDiv)

const resetButton = document.createElement('button')
resetButton.id = "reset_button"
resetButton.textContent = "Play Again"
resetButton.style.display = "none"
document.body.appendChild(resetButton)

function endGame(){
    const allButtons =keyboard_div.querySelectorAll('button')
    allButtons.forEach(button => button.disabled = true)
    resetButton.style.display = "block"
}
function updateDisplay(){
    displaydiv.innerHTML = "";
    let hasWon = true;
    secretWord.split("").forEach(letter => {
        const tile = document.createElement('span')
        tile.classList.add("tile")

        if(guessedLetters.includes(letter)){
            tile.textContent = letter;
            tile.classList.add("revealed")
        }else{
            tile.textContent = ""
            hasWon = false
        }
        displaydiv.appendChild(tile)
    })
    scorediv.textContent = `wins: ${wins} | Losses: ${losses} | Mistakes: ${wrongAttempts}/${maxAttempts}`
    hangmanImage.src = `./assets/${Math.min(wrongAttempts, maxAttempts)}.jpg`

    if (hasWon && secretWord !== ""){
        messageDiv.textContent = "You did it, you aren't braindead like the loser who got it wrong, what a bozo that guy is"
        messageDiv.style.color = "green"
        wins++
        endGame()
    }else if(wrongAttempts >= maxAttempts){
        messageDiv.textContent = `Game over! fucking loser, the word was: ${secretWord} your so bad at this, git gud`
        messageDiv.style.color = "red"
        losses++
        endGame()
    }
}
function startnewgame(){
    let newWord = secretWord;
    while(newWord === secretWord){
        newWord = words[Math.floor(Math.random() * words.length)]
    }
    secretWord = newWord
    guessedLetters= []
    wrongAttempts = 0;
    messageDiv.textContent= ""
    resetButton.style.display = "none"
    
    scorediv.textContent = `wins: ${wins} | Losses: ${losses} | Mistakes: ${wrongAttempts}/${maxAttempts}`
    const allButtons = keyboard_div.querySelectorAll('button');
    allButtons.forEach(button => button.disabled = false)

    updateDisplay();
}
const alphabet = "QWERTYUIOPASDFGHJKLZXCVBNM"

alphabet.split("").forEach(letter => {
    const button = document.createElement('button')
    button.textContent = letter;

    button.addEventListener('click', function(){
        button.disabled= true;
        guessedLetters.push(letter)
        if(!secretWord.includes(letter)){
            wrongAttempts++;
        }
        updateDisplay()
    })
    keyboard_div.appendChild(button);
})
resetButton.addEventListener('click', startnewgame)

document.addEventListener('keydown', function(event){
    const pressedLetter = event.key.toUpperCase()
    if(pressedLetter >= 'A' & pressedLetter <= 'Z' && event.key.length === 1){
        const allButton = keyboard_div.querySelectorAll('button')
        let matchingButton = null;
        allButton.forEach(button => {
            if (button.textContent === pressedLetter){
                matchingButton = button;
            }
        })
        if(matchingButton && !matchingButton.disabled){
            matchingButton.disabled = true;
            guessedLetters.push(pressedLetter);
            if(!secretWord.includes(pressedLetter)){
                wrongAttempts++;
            }
            updateDisplay()
        }

    }
})

startnewgame()