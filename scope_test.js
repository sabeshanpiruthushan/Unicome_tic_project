let globalScore = 100;
let level = 1;
function playGame() {
let level = 1;
let globalScore = 50; // Shadowing the global variable
console.log("Inside Game - Level:", level);
console.log("Inside Game - Score:", globalScore);
}
playGame();
console.log("Outside Game - Score:", globalScore);
console.log("Outside Game - Level:", level); // UNCOMMENT THIS LINE TO SEE THE ERROR



// answer

