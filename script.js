
let quizData = [
{
question:"Which language is used for Android Development?",
answers:["Java","Python","PHP","C"],
correct:"Java"
},
{
question:"What does HTML stand for?",
answers:[
"Hyper Text Markup Language",
"High Tool Machine Language",
"Home Text Markup Language",
"None"
],
correct:"Hyper Text Markup Language"
}
];

let currentQuestion = 0;
let score = 0;
let timer = 15;
let interval;

const question = document.getElementById("question");
const answers = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const progress = document.querySelector(".progress");

function showUserPanel(){

document.getElementById("login-page").classList.add("hidden");
document.getElementById("user-panel").classList.remove("hidden");

loadQuestion();

}

function showAdminPanel(){

document.getElementById("login-page").classList.add("hidden");
document.getElementById("admin-panel").classList.remove("hidden");

renderQuestionList();

}

function goHome(){

location.reload();

}

function startTimer(){

clearInterval(interval);

timer = 15;

document.getElementById("timer").innerText = timer;

interval = setInterval(()=>{

timer--;

document.getElementById("timer").innerText = timer;

if(timer <= 0){

clearInterval(interval);

nextQuestion();

}

},1000);

}

function loadQuestion(){

answers.innerHTML = "";

startTimer();

const q = quizData[currentQuestion];

document.getElementById("question-no").innerText = currentQuestion + 1;

progress.style.width =
((currentQuestion)/quizData.length)*100 + "%";

question.innerText = q.question;

q.answers.forEach(ans=>{

const btn = document.createElement("button");

btn.innerText = ans;

btn.onclick = ()=>checkAnswer(btn,q.correct);

answers.appendChild(btn);

});

}

function checkAnswer(button,correct){

clearInterval(interval);

const buttons = answers.querySelectorAll("button");

buttons.forEach(btn=>{

btn.disabled = true;

if(btn.innerText === correct){
btn.classList.add("correct");
}else{
btn.classList.add("wrong");
}

});

if(button.innerText === correct){

score++;

document.getElementById("score").innerText = score;

}

}

function nextQuestion(){

currentQuestion++;

if(currentQuestion < quizData.length){

loadQuestion();

}else{

showResult();

}

}

nextBtn.addEventListener("click",()=>{

nextQuestion();

});

function showResult(){

document.querySelector(".quiz-card").innerHTML = `
<h1 style="text-align:center;font-size:55px;margin-bottom:20px;">
🏆 QUIZ COMPLETED
</h1>

<h2 style="text-align:center;">
You Scored ${score} / ${quizData.length}
</h2>

<button onclick="location.reload()" style="margin-top:40px;width:100%;">
Play Again
</button>
`;

}

function addQuestion(){

const questionText = document.getElementById("new-question").value;

const ans1 = document.getElementById("ans1").value;
const ans2 = document.getElementById("ans2").value;
const ans3 = document.getElementById("ans3").value;
const ans4 = document.getElementById("ans4").value;

const correct = document.getElementById("correct-answer").value;

if(questionText === ""){
alert("Enter Question");
return;
}

quizData.push({
question:questionText,
answers:[ans1,ans2,ans3,ans4],
correct:correct
});

renderQuestionList();

document.getElementById("new-question").value="";
document.getElementById("ans1").value="";
document.getElementById("ans2").value="";
document.getElementById("ans3").value="";
document.getElementById("ans4").value="";
document.getElementById("correct-answer").value="";

alert("✅ Question Added Successfully");

}

function renderQuestionList(){

const list = document.getElementById("question-list");

list.innerHTML = "";

quizData.forEach((q,index)=>{

const div = document.createElement("div");

div.classList.add("question-item");

div.innerHTML = `
<h3>${index+1}. ${q.question}</h3>
<p>✔ Correct: ${q.correct}</p>
`;

list.appendChild(div);

});

}
