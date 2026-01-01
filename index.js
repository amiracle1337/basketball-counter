const scoreNumbersHome = document.getElementById("score-numbers-home")
const scoreNumbersGuest = document.getElementById("score-numbers-guest")

let countHome = 0
let countGuest = 0

function updateScore(team, points) {
    if (team === 'home') {
        countHome += points
        scoreNumbersHome.textContent = countHome
    } else {
        countGuest += points
        scoreNumbersGuest.textContent = countGuest
    }
}

function homeIncrementOne() {
    updateScore('home', 1)
}

function homeIncrementTwo() {
    updateScore('home', 2)
}

function homeIncrementThree() {
    updateScore('home', 3)
}

function guestIncrementOne() {
    updateScore('guest', 1)
}

function guestIncrementTwo() {
    updateScore('guest', 2)
}

function guestIncrementThree() {
    updateScore('guest', 3)
}

function resetGame() {
    countHome = 0
    countGuest = 0
    scoreNumbersHome.textContent = 0
    scoreNumbersGuest.textContent = 0
}
