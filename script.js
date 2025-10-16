const timer = document.getElementById('timer');
const question = document.getElementById('questions');
const option = document.querySelectorAll('.options');
const submit = document.getElementById('submit-button');
var questionAndOptions = document.getElementById('questions and options')
var container = document.getElementsByClassName('container');

// Questions and answers array//
const questionsAndAnswers = [
  {
   question:"What is the capital of the United States?",
   options:['Washington','Washington D.C','Texas','New York'],
   correctAnswer:'Washington D.C'
  },

  {
    question:"Who invented the light bulb?",
    options:['Alexander Graham','Isaac Newton','Thomas Edison','Albert Einstein'],
    correctAnswer: 'Thomas Edison'
  },

  {
   question:"In what year did the berlin wall fall?",
    options:['1975','1969','1963','1989'],
    correctAnswer: '1989'
  },

  {
   question:"What is the value of Pi (π) rounded to two decimal places?",
    options:['3.14','3.20','3.28','3.16'],
    correctAnswer:'3.14'
  },

  {
    question:"What is the powerhouse of the cell?",
    options:['Nucleus','Cytoplasm','Mitochondria','Membrane'],
    correctAnswer: 'Mitochondria'
  },

  {
    question:"Who wrote 1984?",
    options:['Williams Shakespeare','George Orwell','James Allen','Carl Newport'],
    correctAnswer: 'George Orwell'
  },

  {
    question:"How many continents are there in the world?",
    options:['5','7','6','8'],
    correctAnswer: '7'
  },

  {
    question:"Which ocean is the largest by surface area?",
    options:['Atlantic Ocean','Indian Ocean','Arctic Ocean','Pacific Ocean'],
    correctAnswer: 'Pacific Ocean'
  },

  {
    question:"If a triangle has angles of 90° and 45°, what is the third angle?",
    options:['45°','180°','90°','360°'],
    correctAnswer: '45°'
  },

  {
    question:"What is the name of the wizarding school Harry Potter attends?",
    options:['Castelobruxo','Uagadou','Hogwarts','Ilvermorny School of Witchcraft and Wizardry'],
    correctAnswer: 'Hogwarts'
  }
];

let count = 15;
let score = 0;
let clickedButton = null;
let correctAnswerButton = null;
let currentQuestionIndex = 0;

function displayQuestion(index) {
  currentQuestion = questionsAndAnswers[index];
  question.innerHTML = currentQuestion.question;
    option.forEach((opt, i) => {
    opt.innerHTML = `${String.fromCharCode(65 + i)}.)${currentQuestion.options[i]}`;
    opt.style.backgroundColor = ''; // Reset background
    opt.onclick = handleOptionClick;
    if (currentQuestion.options[i] === currentQuestion.correctAnswer) {
      correctAnswerButton = opt;
    }
  });
  clickedButton = null;
}

questionAndOptions = displayQuestion(currentQuestionIndex);

function nextQuestion() {
  setTimeout(()=>{
    if(currentQuestionIndex >= questionsAndAnswers.length - 1) {
       if (score >= 7) {
        container[0].innerHTML = `<h2><img src='Assets/trophy_img.jpg' alt='trophy_img'/><br/>
        Great job,your final score is ${score} over 10</h2>
        <button id="restart-button" onclick="restartQuiz()">Restart</button>`
       } else if (score < 7 && score > 0) {
        container[0].innerHTML = `<h2><img src='Assets/try_again.png' alt='try_again' /><br/>
        Your final score is ${score} over 10,you can do better.Try again</h2>
        <button id="restart-button" onclick="restartQuiz()">Try again</button>`
       }
  }
  currentQuestionIndex++
  displayQuestion(currentQuestionIndex);
  option.forEach(opt=>{
    opt.addEventListener('click',handleOptionClick);
  })
  submit.addEventListener('click',handleSubmitClick);
  count = 15;
  timer.textContent = count;
  }
  ,2000);
}

setInterval(() =>{
  timer.textContent = count;
  count-- ;

  if(count === 0) {
    count = 15;
    questionAndOptions = nextQuestion();
  }
},1000)


//Adding an event listener to each option to check which option was clicked
function handleOptionClick() {
  clickedButton = this;
  console.log(clickedButton);
}

option.forEach(opt => {
  opt.addEventListener('click',handleOptionClick);
})

//looping through the options array to find the correct answer
for(let i=0; i<option.length; i++){
  if(option[i].innerHTML.includes(currentQuestion.correctAnswer)){
    correctAnswerButton = option[i];
  }
}

// sounds to be played when the user clicks on the right or wrong answer
correctSound = new Audio('Assets/correct.mp3');
wrongSound = new Audio('Assets/wrong.mp3');

//Adding an event listener to the submit button to check if the user's answer is correct or not
function handleSubmitClick() {
  if(clickedButton === null){
    alert('Please select an option');
  } 
  else if (clickedButton.innerHTML.includes(currentQuestion.correctAnswer)){
    clickedButton.style.backgroundColor = '#00FF00';
    correctSound.play();
    if (score >= 0) {
      score++;
    }
  }
  else {
    clickedButton.style.backgroundColor = '#FF0000';
    correctAnswerButton.style.backgroundColor = '#00FF00';
    wrongSound.play();
    if (score > 0) {
      score--;
    }
  }
  option.forEach(opt=>{
  opt.removeEventListener('click',handleOptionClick);
  })
  submit.removeEventListener('click',handleSubmitClick);
  count = 15;
  nextQuestion();
}

submit.addEventListener('click',handleSubmitClick);

function skipButton() {
  nextQuestion();
  correctAnswerButton.style.backgroundColor = '#00FF00';
  count = 15;
}

function restartQuiz() {
  location.reload();
}