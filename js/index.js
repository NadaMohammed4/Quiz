import Question from "./question.js";
import Quiz from "./quiz.js";

// Get html Elements
export const questionContainer = document.querySelector(".questions-container");
export const quizOptions = document.getElementById("quizOptions");
export const categoryMenu = document.getElementById("categoryMenu");
export const difficultyOptions = document.getElementById("difficultyOptions");
export const questionsNumber = document.getElementById("questionsNumber");
const startQuizBTN = document.getElementById("startQuiz");

//& >===========> App variables
export let questions = [];
export let newQuiz = {};

// events bta3ty
startQuizBTN.addEventListener("click", async function () {
  const category = categoryMenu.value;
  const difficulty = difficultyOptions.value;
  const amount = questionsNumber.value;
  // console.log(category, amount, difficulty);

  newQuiz = new Quiz(difficulty, amount, category);
  questions = await newQuiz.getQuestion();
  console.log(questions);
  quizOptions.classList.replace("d-flex", "d-none");
  const firstQuestion = new Question(0);
  firstQuestion.displayQuestion();
});
