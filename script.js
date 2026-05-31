const questions = [

{
question:"Which language is used for creating webpage structure?",
options:["HTML","Python","Java","C++"],
answer:"HTML"
},

{
question:"Which language is used for webpage styling?",
options:["CSS","Java","Python","DSA"],
answer:"CSS"
},

{
question:"Which language adds interactivity to websites?",
options:["JavaScript","HTML","Python","Java"],
answer:"JavaScript"
},

{
question:"Which language is popular for AI and Data Science?",
options:["Python","CSS","HTML","Java"],
answer:"Python"
},

{
question:"What does DSA stand for?",
options:[
"Data Structures and Algorithms",
"Digital System Access",
"Dynamic Software Analysis",
"Data Storage Application"
],
answer:"Data Structures and Algorithms"
},

{
question:"Which language is platform independent?",
options:["Java","HTML","CSS","DSA"],
answer:"Java"
}

];

let currentQuestion = 0;
let score = 0;

const question = document.getElementById("question");
const buttons = document.querySelectorAll(".option-btn");
const result = document.getElementById("result");
const scoreDisplay = document.getElementById("score");
const levelDisplay = document.getElementById("level");
const progressBar = document.getElementById("progressBar");
const restartBtn = document.getElementById("restartBtn");

function loadQuestion(){

    let q = questions[currentQuestion];

    question.innerText = q.question;

    buttons.forEach((btn,index)=>{
        btn.innerText = q.options[index];
        btn.style.display="block";
    });

    levelDisplay.innerText = currentQuestion + 1;

    progressBar.style.width =
    ((currentQuestion)/questions.length)*100 + "%";
}

buttons.forEach(button=>{

    button.addEventListener("click",()=>{

        const selected = button.innerText;

        if(selected === questions[currentQuestion].answer){

            score += 10;

            result.innerHTML =
            "✅ Correct Answer!";
        }

        else{

            result.innerHTML =
            "❌ Wrong Answer!";
        }

        scoreDisplay.innerText = score;

        currentQuestion++;

        if(currentQuestion < questions.length){

            setTimeout(()=>{
                result.innerHTML="";
                loadQuestion();
            },1000);

        }else{

            finishGame();
        }
    });
});

function finishGame(){

    question.innerHTML =
    "🎉 Congratulations! You Completed The Programming Adventure!";

    document.querySelector(".options").style.display="none";

    result.innerHTML =
    "🏆 Final Score: " + score + " / 60";

    progressBar.style.width="100%";

    restartBtn.style.display="inline-block";
}

function restartGame(){

    currentQuestion = 0;
    score = 0;

    scoreDisplay.innerText = 0;

    document.querySelector(".options").style.display="grid";

    restartBtn.style.display="none";

    loadQuestion();
}

loadQuestion();