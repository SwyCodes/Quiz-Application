
const questions = [
    {
        question: "Which language is used for web page structure?",
        options: ["CSS", "HTML", "JavaScript", "Python"],
        answer: "HTML"
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "Java", "CSS", "C++"],
        answer: "CSS"
    },
    {
        question: "Which language makes web pages interactive?",
        options: ["JavaScript", "HTML", "CSS", "SQL"],
        answer: "JavaScript"
    },
    {
        question: "Which symbol is used for an ID selector in CSS?",
        options: [".", "#", "*", "&"],
        answer: "#"
    },
    {
        question: "Which method displays a message in JavaScript?",
        options: ["print()", "show()", "alert()", "display()"],
        answer: "alert()"
    }
];

let savedQuestions = JSON.parse(
    localStorage.getItem("savedQuestions")
) || [];

let currentQuestion = 0;
let score = 0;
let userAnswers = [];

const welcomeSection = document.getElementById("welcome-section");
const quizSection = document.getElementById("quiz-section");
const resultSection = document.getElementById("result-section");
const revisionSection = document.getElementById("revision-section");

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const scoreElement = document.getElementById("score");
const revisionElement = document.getElementById("revision-question");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const backBtn = document.getElementById("back-btn");
const revisionBtn = document.getElementById("revision-btn");

startBtn.addEventListener("click", () => {
    welcomeSection.style.display = "none";
    quizSection.style.display = "block";
    
    showQuestion();
});


function showQuestion() {
    
    
    let q = questions[currentQuestion];

    questionElement.textContent = q.question;
    optionsElement.innerHTML = "";

    questionElement.style.position = "relative";
    questionElement.style.padding = "40px";

    const starBtn = document.createElement ("button");

    starBtn.textContent = savedQuestions.includes(currentQuestion)?"⭐":"☆";

    starBtn.classList.add("star-btn");
    starBtn.style.background = "transparent";
    starBtn.style.border = "none";
    starBtn.style.color = "gold";
    starBtn.style.fontSize = "24px";
    starBtn.style.padding = "0";
    startBtn.style.cursor = "pointer";

    starBtn.style.position = "absolute";
    starBtn.style.top = "0";
    starBtn.style.right = "0";


    
    
    starBtn.addEventListener("click" , () => {

        if(savedQuestions.includes(currentQuestion)) {

            savedQuestions = savedQuestions.filter(
                index => index !== currentQuestion
            );

           starBtn.textContent = "☆";

        } else {
            savedQuestions.push(currentQuestion);
            starBtn.textContent = "⭐";
        }
        
        localStorage.setItem(
            "savedQuestions",
            JSON.stringify(savedQuestions)
        );

    });
    questionElement.appendChild(starBtn);

    q.options.forEach(option => {

        const button = document.createElement("button");

        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(button, option);
        });
       
        optionsElement.appendChild(button);
       
        if (userAnswers[currentQuestion] !== undefined) {

    button.disabled = true;

    if (option === q.answer) {
        button.style.background = "#22c55e";
        button.style.color = "white";
    }

    if (option === userAnswers[currentQuestion] && option !== q.answer) {
        button.style.background = "#ef4444";
        button.style.color = "white";
    }
}
    });
}


function checkAnswer(button, selectedOption) {
    
    userAnswers[currentQuestion] = selectedOption;
    const correctAnswer = questions[currentQuestion].answer;

    const allButtons = optionsElement.querySelectorAll("button");

    allButtons.forEach(btn => {
        btn.disabled = true;

        if (btn.textContent === correctAnswer) {
            btn.style.background = "#22c55e";
            btn.style.color = "white";
        }
    });

    if (selectedOption === correctAnswer) {
        score++;
    } else {
        button.style.background = "#ef4444";
        button.style.color = "white";
    }

    nextBtn.style.display = "inline-block";
    backBtn.style.display = "inline-block";
}

nextBtn.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

backBtn.addEventListener("click", () => {
    
    if(currentQuestion > 0){
          currentQuestion--;
          showQuestion();
    } 

});


function showResult() {

    quizSection.style.display = "none";
    resultSection.style.display = "block";

    let percentage = (score / questions.length)*100;

    scoreElement.textContent =
        `Your Score: ${score} / ${questions.length}`;

    scoreElement.textContent += 
      `| percentage: ${percentage}%`;

    if(percentage >= 80){
      scoreElement.textContent += 
      "| Excellent"; 
    }
    else if(percentage < 80 && percentage >= 50){
      scoreElement.textContent += 
      "| Good"; 
    }
    else {
        scoreElement.textContent += 
      "| Need more practice"; 
    }

}

restartBtn.addEventListener("click", () => {

    currentQuestion = 0;
    score = 0;
    userAnswers = [];

    revisionSection.style.display = "none";
    welcomeSection.style.display = "block";
});

function showRevisionQuestions() {
    revisionElement.textContent = ""; 
    
    savedQuestions.forEach(index => {

    let question = document.createElement("p");

    question.textContent = questions[index].question;

    revisionElement.appendChild(question);
   });
   
}

revisionBtn.addEventListener("click", ()=>{
    resultSection.style.display = "none";
    revisionSection.style.display = "block";

    showRevisionQuestions();
})


