const storageKey = "rede_escolar_perguntas";

const defaultQuestions = [
  "Qual é o endereço IP do servidor DNS nesta rede?",
  "Qual é o gateway da rede 192.168.4.0?",
  "Qual protocolo é utilizado para transferência de ficheiros?",
  "Qual método de segurança foi utilizado nas redes WiFi?"
];

let questions = JSON.parse(localStorage.getItem(storageKey)) || [...defaultQuestions];
let editingIndex = null;

const form = document.getElementById("questionForm");
const input = document.getElementById("questionInput");
const searchInput = document.getElementById("searchInput");
const questionList = document.getElementById("questionList");
const questionCount = document.getElementById("questionCount");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const resetDataBtn = document.getElementById("resetDataBtn");

function saveQuestions() {
  localStorage.setItem(storageKey, JSON.stringify(questions));
}

function renderQuestions() {
  const term = searchInput.value.trim().toLowerCase();

  const filtered = questions
    .map((question, index) => ({ question, index }))
    .filter(item => item.question.toLowerCase().includes(term));

  questionCount.textContent = `${questions.length} pergunta${questions.length !== 1 ? "s" : ""}`;

  if (!filtered.length) {
    questionList.innerHTML = `<div class="empty-state">Nenhuma pergunta encontrada.</div>`;
    return;
  }

  questionList.innerHTML = filtered.map(item => `
    <article class="question-item">
      <p><strong>Q${item.index + 1}.</strong> ${item.question}</p>
      <div class="question-actions">
        <button class="btn btn-secondary" type="button" onclick="startEdit(${item.index})">Editar</button>
        <button class="btn btn-danger" type="button" onclick="deleteQuestion(${item.index})">Apagar</button>
      </div>
    </article>
  `).join("");
}

function resetForm() {
  form.reset();
  editingIndex = null;
  cancelEditBtn.hidden = true;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const value = input.value.trim();
  if (!value) return;

  if (editingIndex === null) {
    questions.push(value);
  } else {
    questions[editingIndex] = value;
  }

  saveQuestions();
  renderQuestions();
  resetForm();
});

searchInput.addEventListener("input", renderQuestions);

cancelEditBtn.addEventListener("click", resetForm);

resetDataBtn.addEventListener("click", () => {
  questions = [...defaultQuestions];
  saveQuestions();
  renderQuestions();
  resetForm();
});

window.startEdit = function(index) {
  editingIndex = index;
  input.value = questions[index];
  input.focus();
  cancelEditBtn.hidden = false;

  window.scrollTo({
    top: document.getElementById("crud").offsetTop - 90,
    behavior: "smooth"
  });
};

window.deleteQuestion = function(index) {
  questions.splice(index, 1);
  saveQuestions();
  renderQuestions();

  if (editingIndex === index) {
    resetForm();
  }
};

const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealItems.forEach(item => observer.observe(item));

renderQuestions();