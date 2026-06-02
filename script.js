const navLinks = document.getElementById('navLinks');
const menuToggle = document.getElementById('menuToggle');
const themeToggle = document.getElementById('themeToggle');
const scrollProgress = document.getElementById('scrollProgress');
const uploadInput = document.getElementById('uploadInput');
const uploadZone = document.getElementById('uploadZone');
const uploadButton = document.getElementById('uploadButton');
const uploadFileName = document.getElementById('uploadFileName');
const uploadStatus = document.getElementById('uploadStatus');
const scoreValue = document.getElementById('scoreValue');
const skillScore = document.getElementById('skillScore');
const strengthValue = document.getElementById('strengthValue');
const scoreCircle = document.getElementById('scoreCircle');
const missingKeywordsList = document.getElementById('missingKeywordsList');
const strengthMeterBar = document.getElementById('strengthMeterBar');
const uploadFileBtn = document.getElementById('uploadFileBtn');
const resumeFileInput = document.getElementById('resumeFileInput');
const uploadPanelName = document.getElementById('uploadPanelName');
const uploadPanelStatus = document.getElementById('uploadPanelStatus');
const uploadPanelScore = document.getElementById('uploadPanelScore');
const uploadPanelSuggestion = document.getElementById('uploadPanelSuggestion');
const uploadNotification = document.getElementById('uploadNotification');
const faqItems = document.querySelectorAll('.faq-item');
const reveals = document.querySelectorAll('.reveal');
const counter1 = document.getElementById('counter1');
const counter2 = document.getElementById('counter2');
const counter3 = document.getElementById('counter3');

const sampleKeywords = [
  'project management',
  'team leadership',
  'data analysis',
  'process optimization',
  'stakeholder engagement',
  'cross-functional',
  'performance improvement',
];

const sampleSuggestions = [
  'Add measurable achievements to highlight impact.',
  'Include relevant keywords from the job description.',
  'Use concise phrasing for stronger ATS parsing.',
  'Add a clear summary of your top skills.',
  'Highlight quantifiable results and metrics.',
];

let selectedTheme = localStorage.getItem('ats-theme') || 'dark';

function updateScrollProgress() {
  const scroll = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const width = height ? (scroll / height) * 100 : 0;
  scrollProgress.style.width = `${width}%`;
}

function toggleMenu() {
  navLinks.classList.toggle('show');
}

function applyTheme(theme) {
  selectedTheme = theme;
  localStorage.setItem('ats-theme', theme);
  document.body.classList.toggle('dark-mode', theme === 'dark');
  document.body.classList.toggle('light-mode', theme === 'light');
  themeToggle.innerHTML = theme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}

function animateCounters() {
  const targets = [
    { el: counter1, value: 420 },
    { el: counter2, value: 35 },
    { el: counter3, value: 98 },
  ];

  targets.forEach(({ el, value }) => {
    let current = 0;
    const increment = Math.ceil(value / 80);
    const interval = setInterval(() => {
      current += increment;
      if (current >= value) {
        current = value;
        clearInterval(interval);
      }
      el.textContent = `${current}${el === counter2 ? '%' : ''}`;
    }, 20);
  });
}

function bindRevealObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  reveals.forEach((element) => observer.observe(element));
}

function setCircularScore(score) {
  if (!scoreCircle) return;
  scoreValue.innerText = score;
  const degrees = score * 3.6;
  scoreCircle.style.background = `conic-gradient(#4fd1ff ${degrees}deg, rgba(255,255,255,0.08) 0deg)`;
}

function setAnalysisResults({ score, skill, strength, missing, suggestion }) {
  setCircularScore(score);
  skillScore.innerText = `${skill}%`;
  strengthValue.innerText = `${strength}%`;
  uploadPanelScore.innerText = `${score}%`;
  uploadPanelSuggestion.innerText = suggestion;
  uploadPanelStatus.innerText = 'Validated';
  uploadPanelName.innerText = uploadFileName.textContent || 'Resume.pdf';
  missingKeywordsList.innerHTML = missing.map((keyword) => `<li>${keyword}</li>`).join('');
  strengthMeterBar.style.width = `${strength}%`;
}

function analyzeResumeText(text) {
  const normalized = text.toLowerCase();
  const score = Math.min(100, 60 + normalized.length / 12 + sampleKeywords.filter((keyword) => normalized.includes(keyword)).length * 8);
  const skill = Math.min(100, 70 + normalized.split(' ').filter(Boolean).length / 20);
  const strength = Math.min(100, score - 5);
  const missing = sampleKeywords.filter((keyword) => !normalized.includes(keyword));
  const suggestion = sampleSuggestions[Math.floor(Math.random() * sampleSuggestions.length)];
  return { score: Math.round(score), skill: Math.round(skill), strength: Math.round(strength), missing: missing.slice(0, 5), suggestion };
}

function showToast(message, type = 'info') {
  const toast = document.getElementById('toast');
  toast.innerText = message;
  toast.className = `toast ${type}`;
  toast.classList.remove('hidden');
  toast.style.opacity = '1';
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.classList.add('hidden'), 300);
  }, 3200);
}

function getFileAnalysis(fileName) {
  const baseText = fileName.replace(/[^a-zA-Z ]/g, ' ');
  return analyzeResumeText(baseText + ' resume experience leadership skilled formatted');
}

function showUploadStatus(valid, fileName) {
  uploadFileName.innerText = fileName;
  uploadStatus.innerText = valid ? 'Ready to analyze' : 'Unsupported format';
  uploadPanelName.innerText = fileName;
  uploadPanelStatus.innerText = valid ? 'Ready to analyze' : 'Invalid file';
}

function handleFile(file) {
  if (!file) return;
  const allowedTypes = ['application/pdf'];
  const valid = allowedTypes.includes(file.type) || file.name.toLowerCase().endsWith('.pdf');
  showUploadStatus(valid, file.name);
  if (!valid) {
    showToast('Only PDF files are supported.', 'error');
    return;
  }

  uploadNotification.classList.remove('hidden');
  uploadNotification.innerText = 'Resume accepted. Simulating ATS analysis...';
  uploadNotification.style.background = 'rgba(79, 209, 255, 0.12)';

  setTimeout(() => {
    const data = getFileAnalysis(file.name);
    setAnalysisResults(data);
    showToast('ATS simulation complete.', 'success');
  }, 950);
}

function handleDrop(event) {
  event.preventDefault();
  const file = event.dataTransfer.files[0];
  uploadZone.classList.remove('is-dragover');
  handleFile(file);
}

function handleDragOver(event) {
  event.preventDefault();
  uploadZone.classList.add('is-dragover');
}

function handleDragLeave() {
  uploadZone.classList.remove('is-dragover');
}

function initParticles() {
  const container = document.querySelector('.bg-particles');
  if (!container) return;
  const count = 18;
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    const size = 6 + Math.random() * 20;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.background = `rgba(79, 209, 255, ${0.12 + Math.random() * 0.18})`;
    particle.style.animationDuration = `${10 + Math.random() * 10}s`;
    particle.style.animationDelay = `${Math.random() * 4}s`;
    container.appendChild(particle);
  }
}

function initFaq() {
  faqItems.forEach((item) => {
    const button = item.querySelector('.faq-question');
    button.addEventListener('click', () => {
      item.classList.toggle('active');
    });
  });
}

function bindEvents() {
  menuToggle.addEventListener('click', toggleMenu);
  themeToggle.addEventListener('click', () => applyTheme(selectedTheme === 'dark' ? 'light' : 'dark'));
  uploadZone.addEventListener('click', () => uploadInput.click());
  uploadButton.addEventListener('click', () => uploadInput.click());
  uploadInput.addEventListener('change', (event) => handleFile(event.target.files[0]));
  uploadZone.addEventListener('dragover', handleDragOver);
  uploadZone.addEventListener('dragleave', handleDragLeave);
  uploadZone.addEventListener('drop', handleDrop);
  uploadFileBtn.addEventListener('click', () => resumeFileInput.click());
  resumeFileInput.addEventListener('change', (event) => handleFile(event.target.files[0]));
  window.addEventListener('scroll', updateScrollProgress);
}

function init() {
  applyTheme(selectedTheme);
  bindEvents();
  initParticles();
  bindRevealObserver();
  animateCounters();
  initFaq();
  setTimeout(() => {
    document.querySelectorAll('.faq-item').forEach((item, index) => {
      setTimeout(() => item.classList.add('visible'), index * 120);
    });
  }, 500);
}

window.addEventListener('DOMContentLoaded', init);
