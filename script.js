let score = 0;
let streak = 0;
let correctAnswer;

const questionText = document.getElementById("question");
const feedbackText = document.getElementById("feedback");
const answerInput = document.getElementById("answer");
const scoreDisplay = document.getElementById("score");
const streakDisplay = document.getElementById("streak");

function generateQuestion() {
    let a = Math.floor(Math.random() * 15) + 1;
    let b = Math.floor(Math.random() * 15) + 1;
    const ops = ["+", "-", "*"];
    const op = ops[Math.floor(Math.random() * ops.length)];

    if (op === "+") correctAnswer = a + b;
    if (op === "-") correctAnswer = a - b;
    if (op === "*") correctAnswer = a * b;

    questionText.textContent = `${a} ${op} ${b} = ?`;
    feedbackText.textContent = "";
    answerInput.value = "";
    answerInput.focus();
}

function checkAnswer() {
    const userAnswer = Number(answerInput.value);
    if (answerInput.value === "") return;

    if (userAnswer === correctAnswer) {
        score++;
        streak++;
        feedbackText.textContent = "✔ Correct!";
        feedbackText.style.color = "#9eff9e";
    } else {
        streak = 0;
        feedbackText.textContent = `✘ Wrong! Answer: ${correctAnswer}`;
        feedbackText.style.color = "#ff9e9e";
    }

    scoreDisplay.textContent = score;
    streakDisplay.textContent = streak;

    generateQuestion();
}

document.getElementById("submit-btn").addEventListener("click", checkAnswer);
answerInput.addEventListener("keypress", e => { if(e.key === "Enter") checkAnswer(); });

window.onload = generateQuestion;
