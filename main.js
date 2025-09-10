// Basic interactivity for Task 1
// - loginBtn: shows an alert (simple interactivity)
// - bookNow(movie): shows a friendly booking alert (Task 1 requirement)
// - openDetails: opens a simple modal to simulate movie details

document.addEventListener('DOMContentLoaded', function(){
  const loginBtn = document.getElementById('loginBtn');
  loginBtn.addEventListener('click', function(){
    alert('Login / Signup: This is a demo. Implement real auth in later tasks.');
  });

  const closeModalBtn = document.getElementById('closeModal');
  closeModalBtn && closeModalBtn.addEventListener('click', closeModal);

  // close modal on overlay click
  const modal = document.getElementById('modal');
  modal.addEventListener('click', function(e){
    if(e.target === modal) closeModal();
  });
});

function bookNow(movieTitle){
  // Simple JS alert to satisfy Task 1 requirement of interaction
  const msg = `You clicked Book for "${movieTitle}".\nThis is Task-1 demo behavior.\nRecord this screen and upload the video & code to GitHub as per internship instructions.`;
  alert(msg);
}

function openDetails(evt, title){
  evt && evt.preventDefault && evt.preventDefault();
  const modal = document.getElementById('modal');
  document.getElementById('modalTitle').innerText = title;
  document.getElementById('modalText').innerText = `${title} — synopsis & details. (Demo content for Task 1.)`;
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal(){
  const modal = document.getElementById('modal');
  modal.setAttribute('aria-hidden', 'true');
}

// BOOKING FORM VALIDATION
const form = document.getElementById('bookingForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const movie = document.getElementById('movie').value;

  if (!name || !email || !movie) {
    formMessage.textContent = "⚠️ All fields are required.";
    formMessage.style.color = "red";
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email)) {
    formMessage.textContent = "⚠️ Invalid email format.";
    formMessage.style.color = "red";
    return;
  }

  formMessage.textContent = `✅ Booking confirmed for ${movie}. Enjoy the show, ${name}!`;
  formMessage.style.color = "green";
  form.reset();
});

// WATCHLIST FEATURE
const watchlistItems = document.getElementById('watchlistItems');
function addToWatchlist(movieName) {
  const li = document.createElement('li');
  li.textContent = movieName;

  const removeBtn = document.createElement('button');
  removeBtn.textContent = "✖";
  removeBtn.onclick = () => li.remove();

  li.appendChild(removeBtn);
  watchlistItems.appendChild(li);
}

// MODAL FEATURE (from Task 1)
function bookNow(movieTitle){
  alert(`Booking process started for "${movieTitle}".`);
}
function openDetails(evt, title){
  evt.preventDefault();
  const modal = document.getElementById('modal');
  document.getElementById('modalTitle').innerText = title;
  document.getElementById('modalText').innerText = `${title} — Details & synopsis.`;
  modal.setAttribute('aria-hidden', 'false');
}
function closeModal(){
  document.getElementById('modal').setAttribute('aria-hidden', 'true');
}


// QUIZ FEATURE
const quizData = [
  {
    q: "Which movie won the Best Picture Oscar in 2020?",
    options: ["Parasite", "1917", "Joker", "Once Upon a Time in Hollywood"],
    answer: "Parasite"
  },
  {
    q: "Who directed 'Inception'?",
    options: ["Christopher Nolan", "James Cameron", "Steven Spielberg", "Martin Scorsese"],
    answer: "Christopher Nolan"
  },
  {
    q: "Which Marvel movie introduced Black Panther?",
    options: ["Civil War", "Infinity War", "Endgame", "Doctor Strange"],
    answer: "Civil War"
  }
];

let currentQ = 0;
let score = 0;

function loadQuiz() {
  const question = document.getElementById("quizQuestion");
  const optionsBox = document.getElementById("quizOptions");
  const result = document.getElementById("quizResult");

  if (currentQ < quizData.length) {
    question.textContent = quizData[currentQ].q;
    optionsBox.innerHTML = "";

    quizData[currentQ].options.forEach(opt => {
      const btn = document.createElement("button");
      btn.textContent = opt;
      btn.onclick = () => checkAnswer(opt);
      optionsBox.appendChild(btn);
    });

    result.textContent = "";
  } else {
    question.textContent = "Quiz Completed!";
    optionsBox.innerHTML = "";
    document.getElementById("nextQuestion").style.display = "none";
    document.getElementById("quizResult").textContent = `You scored ${score}/${quizData.length}!`;
  }
}

function checkAnswer(selected) {
  const correct = quizData[currentQ].answer;
  const result = document.getElementById("quizResult");
  if (selected === correct) {
    score++;
    result.textContent = "✅ Correct!";
    result.style.color = "lightgreen";
  } else {
    result.textContent = `❌ Wrong! Correct: ${correct}`;
    result.style.color = "red";
  }
}

document.getElementById("nextQuestion").addEventListener("click", () => {
  currentQ++;
  loadQuiz();
});

// Initialize first question
loadQuiz();

// ------------------ API FEATURE ------------------
async function fetchMovies() {
  const results = document.getElementById("movieResults");
  results.innerHTML = "Loading...";

  try {
    // Using OMDb API demo (no key required, but limited results)
    const res = await fetch("https://www.omdbapi.com/?s=batman&apikey=564727fa");
    const data = await res.json();

    if (data.Search) {
      results.innerHTML = "";
      data.Search.slice(0, 6).forEach(movie => {
        const div = document.createElement("div");
        div.classList.add("movie-item");
        div.innerHTML = `
          <img src="${movie.Poster}" alt="${movie.Title}" />
          <p>${movie.Title} (${movie.Year})</p>
        `;
        results.appendChild(div);
      });
    } else {
      results.textContent = "No movies found.";
    }
  } catch (err) {
    results.textContent = "Error fetching movies.";
  }
}