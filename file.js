

function game() {
let playerScore = 0;
let computerScore = 0;
let moves = 0;

function playGame() {
 let btnRock = document.querySelector('.rock')
 let btnPaper = document.querySelector('.paper')
 let btnScissor = document.querySelector('.scissor')
 let playerOptions = [btnRock, btnPaper, btnScissor]
let computerOptions = ['rock', 'paper', 'scissors']


playerOptions.forEach((option)=> {

option.addEventListener('click', function() {
let movesleft = document.querySelector('.movesleft')
moves++
movesleft.textContent = `${5 - moves} moves left`

let computerOption = computerOptions[Math.floor(Math.random()*computerOptions.length)]

winner(this.innerText, computerOption)

if (moves === 5 ){
   return gameOver(playerOptions,movesleft)
}
})

})
}

const winner = (player, computer)=> {

   let result = document.querySelector('.result')
   let playerScoreBoard = document.querySelector('.p-count')
   let computerScoreBoard = document.querySelector('.c-count')
      player = player.toLowerCase();
      computer = computer.toLowerCase();

   if (player === computer){
      result.textContent = 'Tie'
   } 

   else if (computer === 'paper'){
      if (player === 'rock'){
         computerScore++
         result.textContent = 'You Lost!'
         computerScoreBoard.textContent = computerScore
      }else {
         playerScore++
         result.textContent = 'You Won!'
         playerScoreBoard.textContent = playerScore
      }
   }

   else if (computer === 'scissors'){
      if (player === 'paper'){
         computerScore++
         result.textContent = 'You Lost!'
         computerScoreBoard.textContent = computerScore
      }else {
         playerScore++
         result.textContent = 'You Won!'
         playerScoreBoard.textContent = playerScore
      }
   }
   
  else if (computer === 'rock'){
      if (player === 'scissors'){
         computerScore++
         result.textContent = 'You Lost!'
         computerScoreBoard.textContent = computerScore
      }else {
         playerScore++
         result.textContent = 'You Won!'
         playerScoreBoard.textContent = playerScore
      }
   }
}

function gameOver(playerOptions,movesleft){
 let move = document.querySelector('.move')
let result = document.querySelector('.result')
let reloadBtn = document.querySelector('.reload')

  playerOptions.forEach(option => {
            option.style.display = 'none';
        })

move.textContent = "Game Over!"
movesleft.style.display = 'none';

 if (playerScore > computerScore) {
            result.style.fontSize = '2rem';
            result.innerText = 'You Won The Game'
            result.style.color = '#308D46';
        }
    else if (computerScore > playerScore){
             result.style.fontSize = '2rem';
             result.innerText = 'You Lost The Game'
             result.style.color = 'red';
    }
    else if (playerScore === computerScore){
            result.style.fontSize = '2rem';
            result.innerText = 'Tie'
            result.style.color = 'grey';
    }
     
      reloadBtn.innerText = 'Restart';
        reloadBtn.style.display = 'flex'
        reloadBtn.addEventListener('click', () => {
            window.location.reload();
        })

}




playGame()

}

game()


