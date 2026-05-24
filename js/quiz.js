export default class Quiz {
  constructor(diffuclty, numberOfQuestions, Category) {
    this.diffuclty = diffuclty;
    this.numberOfQuestions = numberOfQuestions;
    this.Category = Category;
    this.score = 0;
  }
  async getQuestion() {
    const response = await fetch(
      `https://opentdb.com/api.php?amount=${this.numberOfQuestions}&category=${this.Category}&difficulty=${this.diffuclty}`
    );

    const data = await response.json();
    console.log(data.results);
    return data.results;
  }

  endQuiz() {
    return `
    <div
      class="question shadow-lg col-lg-6 offset-lg-3  p-4 rounded-3 d-flex flex-column justify-content-center align-items-center gap-3"
    >
      <h2 class="mb-0">
      ${
        this.score == this.numberOfQuestions
          ? `Congratulations 🎉`
          : `Your score is ${this.score}`
      }      
      </h2>
      <button class="again btn btn-primary rounded-pill"><i class="bi bi-arrow-repeat"></i> Try Again</button>
    </div>
  `;
  }
}
