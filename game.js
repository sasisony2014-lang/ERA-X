
let coins = 1000;
let cityLevel = 1;

function startGame() {
    document.getElementById("game").innerHTML = `
        <h2>🌆 Welcome to ERA-X Future City!</h2>
        <h3>🪙 Coins: ${coins}</h3>
        <h3>🏙️ City Level: ${cityLevel}</h3>

        <button onclick="buildHouse()">🏠 Build House (100 coins)</button>
        <button onclick="upgradeCity()">⬆️ Upgrade City (200 coins)</button>
    `;
}

function buildHouse() {
    if (coins >= 100) {
        coins -= 100;
        cityLevel++;
        alert("House built successfully!");
        startGame();
    } else {
        alert("Not enough coins!");
    }
}

function upgradeCity() {
    if (coins >= 200) {
        coins -= 200;
        cityLevel++;
        alert("City upgraded!");
        startGame();
    } else {
        alert("Not enough coins!");
    }
}
