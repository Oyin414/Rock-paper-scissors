/*
Call getComputerChoice function
- Put an array with 3 strings as parameter
- Use math.random method with the math.floor method
- multiply the arr.length with math.random to 

*/
let humanScore = 0
let computerScore = 0
const getComputerChoice = (arr) => {
    let choice = ['rock', 'paper', 'scissors']
    return choice[Math.floor(Math.random()*choice.length)]
}
const getHumanChoice = () => {
    return prompt("'rock','paper' or 'scissors'?")}


const playRound = (humanChoice, computerChoice) => {
   humanChoice = humanChoice.toLowerCase()
   let roundWin =` you win! ${humanScore++}`
   let roundLose = `you lose! ${computerChoice++}`
   let tie = `It's a tie`
   if (humanChoice === computerChoice){
    return tie
   }else if (humanChoice === 'rock' && computerChoice === 'scissors'){
    return roundWin
   } else if (humanChoice === 'scissors' && computerChoice === 'paper'){
    return roundWin
   } else if (humanChoice === 'paper' && computerChoice === 'rock'){
    return roundWin
   } else {
    return roundLose
   }
}
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();
console.log(playRound(humanSelection, computerSelection));






