
const API_URL = 'https://opentdb.com/api.php?amount=10&category=18&difficulty=medium&type=multiple';
let questions = [];
let currentQuestion = 0;
let score = 0;

// Fetch questions from API
async function fetchQuestions() {
  const response = await fetch(API_URL);
  const data = await response.json();
  questions = data.results;
}

// Show a question and its options
function showQuestions(q) {
  const container = document.getElementById('question-container');
  container.classList.remove('hide'); // show container

  document.getElementById('question').textContent = decodeHtml(q.question);

  const options = [...q.incorrect_answers, q.correct_answer].sort(() => Math.random() - 0.5);
  const buttons = ['op1', 'op2', 'op3', 'op4'];

  buttons.forEach((id, index) => {
    const btn = document.getElementById(id);
    btn.textContent = decodeHtml(options[index]);
    btn.disabled = false;          // enable buttons
    btn.style.backgroundColor = ''; // reset color
  });

  // Hide Next button until an answer is selected
  document.getElementById('next-btn').classList.add('hide');
}

// Decode HTML entities from API
function decodeHtml(html) {
  const txt = document.createElement('textarea');
  txt.innerHTML = html;
  return txt.value;
}

// Handle answer selection
function selectAnswer(button) {
  const currentQ = questions[currentQuestion - 1]; // currentQuestion was incremented
  const buttons = ['op1', 'op2', 'op3', 'op4'].map(id => document.getElementById(id));

  buttons.forEach(btn => btn.disabled = true); // disable all buttons

  if (button.textContent === decodeHtml(currentQ.correct_answer)) {
    button.style.backgroundColor = 'green';
    score++;
  } else {
    button.style.backgroundColor = 'red';
    // Highlight correct answer
    buttons.forEach(btn => {
      if (btn.textContent === decodeHtml(currentQ.correct_answer)) {
        btn.style.backgroundColor = 'green';
      }
    });
  }

  // Show Next button
  document.getElementById('next-btn').classList.remove('hide');

  // Update score display
  document.getElementById('right-answers').textContent = `Score: ${score}`;
}

// Attach click listeners to answer buttons
['op1', 'op2', 'op3', 'op4'].forEach(id => {
  document.getElementById(id).addEventListener('click', (e) => selectAnswer(e.target));
});

// Start button
document.getElementById('start-btn').addEventListener('click', async () => {
  document.getElementById('start-btn').classList.add('hide');
  await fetchQuestions();
  showQuestions(questions[currentQuestion]);
  currentQuestion++;
});

// Next button
document.getElementById('next-btn').addEventListener('click', () => {
  if (currentQuestion < questions.length) {
    showQuestions(questions[currentQuestion]);
    currentQuestion++;
  } else {
    alert(`Quiz over! Final score: ${score} / ${questions.length}`);
    document.getElementById('question-container').classList.add('hide');
    document.getElementById('next-btn').classList.add('hide');
    document.getElementById('start-btn').classList.remove('hide');
    score = 0;
    currentQuestion = 0;
    document.getElementById('right-answers').textContent = '';
  }
});