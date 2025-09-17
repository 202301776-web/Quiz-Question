import { Component } from '@angular/core';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.css']
})
export class QuizComponent {
  currentQuestion = 0;
  score = 0;
  isQuizFinished = false;

  questions = [
    {
      question: 'What is the capital of Haryana?',
      options: ['Yamunanagar', 'Panipat', 'Gurgaon', 'Chandigarh'],
      answer: 'Chandigarh'
    },
    {
      question: 'What is the capital of Punjab?',
      options: ['Patiala', 'Ludhiana', 'Amritsar', 'Chandigarh'],
      answer: 'Chandigarh'
    },
    {
      question: 'What is the capital of India?',
      options: ['Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
      answer: 'Delhi'
    },
    {
      question: 'What is the capital of Uttarakhand?',
      options: ['Roorkee', 'Haridwar', 'Dehradun', 'Nainital'],
      answer: 'Dehradun'
    },
    {
      question: 'What is the capital of Uttar Pradesh?',
      options: ['Ghaziabad', 'Lucknow', 'Prayagraj', 'Agra'],
      answer: 'Lucknow'
    }
  ];

  selectOption(option: string) {
    const question = this.questions[this.currentQuestion];
    if (option === question.answer) {
      this.score++;
    }
    this.currentQuestion++;
    if (this.currentQuestion >= this.questions.length) {
      this.isQuizFinished = true;
    }
  }

  restartQuiz() {
    this.currentQuestion = 0;
    this.score = 0;
    this.isQuizFinished = false;
  }
}