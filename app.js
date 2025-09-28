// Workout data
const workoutData = {
  day1: {
    title: "Chest & Biceps",
    exercises: [
      {name: "Push-ups", sets: 3, reps: 15, description: "Standard push-ups for chest and tricep development"},
      {name: "Dumbbell Bench Press", sets: 3, reps: 10, description: "Lie on bench, press dumbbells up from chest level"},
      {name: "Bicep Curls", sets: 3, reps: 12, description: "Standing bicep curls with dumbbells"},
      {name: "Chest Fly", sets: 3, reps: 10, description: "Dumbbell flys for chest isolation"},
      {name: "Hammer Curls", sets: 3, reps: 10, description: "Neutral grip bicep curls"}
    ],
    video: "https://www.youtube.com/embed/f8Il5wMT1Lw",
    restTime: 60
  },
  day2: {
    title: "Back & Shoulders",
    exercises: [
      {name: "Pull-ups/Lat Pulldowns", sets: 3, reps: 8, description: "Pull-ups or lat pulldown machine for back width"},
      {name: "Dumbbell Rows", sets: 3, reps: 10, description: "Bent-over dumbbell rows for back thickness"},
      {name: "Shoulder Press", sets: 3, reps: 10, description: "Overhead dumbbell or barbell press"},
      {name: "Lateral Raises", sets: 3, reps: 12, description: "Side lateral raises for shoulder width"},
      {name: "Rear Delt Fly", sets: 3, reps: 12, description: "Reverse fly for rear deltoid development"}
    ],
    video: "https://www.youtube.com/embed/MR1_THjLeo8",
    restTime: 60
  },
  day3: {
    title: "Legs & Arms",
    exercises: [
      {name: "Squats", sets: 3, reps: 15, description: "Bodyweight or weighted squats for leg development"},
      {name: "Lunges", sets: 3, reps: 12, description: "Walking or stationary lunges, 12 reps each leg"},
      {name: "Calf Raises", sets: 3, reps: 15, description: "Standing calf raises for lower leg strength"},
      {name: "Tricep Dips", sets: 3, reps: 10, description: "Chair or bench dips for tricep development"},
      {name: "Close-grip Push-ups", sets: 3, reps: 8, description: "Narrow hand position push-ups for triceps"}
    ],
    video: "https://www.youtube.com/embed/q7rCeOa_m58",
    restTime: 60
  },
  day4: {
    title: "Active Recovery",
    exercises: [
      {name: "Light Walking", sets: 1, reps: "20 min", description: "Easy pace walking for active recovery"},
      {name: "Dynamic Stretching", sets: 1, reps: "10 min", description: "Full body dynamic stretching routine"},
      {name: "Foam Rolling", sets: 1, reps: "10 min", description: "Self-massage with foam roller"},
      {name: "Deep Breathing", sets: 1, reps: "5 min", description: "Relaxation and breathing exercises"}
    ],
    video: "",
    restTime: 30
  },
  day5: {
    title: "Full Body Strength",
    exercises: [
      {name: "Burpees", sets: 3, reps: 8, description: "Full body compound movement"},
      {name: "Deadlifts", sets: 3, reps: 8, description: "Hip hinge movement for posterior chain"},
      {name: "Mountain Climbers", sets: 3, reps: 20, description: "High intensity cardio and core exercise"},
      {name: "Plank", sets: 3, reps: "30 sec", description: "Core stability and strength"},
      {name: "Jumping Jacks", sets: 3, reps: 15, description: "Cardio and coordination exercise"}
    ],
    video: "",
    restTime: 60
  },
  day6: {
    title: "Height Increase Exercises",
    exercises: [
      {name: "Tadasana (Palm Tree Pose)", sets: 3, reps: "30 sec", description: "Stand tall, reach arms up, lift on toes"},
      {name: "Bhujangasana (Cobra Pose)", sets: 3, reps: "30 sec", description: "Lie face down, lift chest and head up"},
      {name: "Paschimottanasana (Forward Bend)", sets: 3, reps: "30 sec", description: "Seated forward fold, reach for toes"},
      {name: "Hanging Exercise", sets: 3, reps: "20 sec", description: "Hang from pull-up bar to decompress spine"},
      {name: "Cat-Cow Stretch", sets: 3, reps: 10, description: "Spinal mobility on hands and knees"},
      {name: "Child's Pose", sets: 3, reps: "30 sec", description: "Resting pose to stretch spine and hips"}
    ],
    video: "https://www.youtube.com/embed/yz6F8-w3K-o",
    restTime: 45
  },
  day7: {
    title: "Rest Day",
    exercises: [
      {name: "Gentle Stretching", sets: 1, reps: "10 min", description: "Light stretching for muscle recovery"},
      {name: "Meditation", sets: 1, reps: "5 min", description: "Mindfulness and relaxation"},
      {name: "Hydration Focus", sets: 1, reps: "8 glasses", description: "Ensure proper hydration throughout the day"},
      {name: "Sleep Optimization", sets: 1, reps: "8 hours", description: "Quality sleep for muscle recovery and growth"}
    ],
    video: "",
    restTime: 0
  }
};

// Global variables
let currentDay = 1;
let timerInterval;
let timerMinutes = 1;
let timerSeconds = 0;
let isTimerRunning = false;

// DOM elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const dayButtons = document.querySelectorAll('.day-btn');
const workoutTitle = document.getElementById('workout-title');
const exercisesContainer = document.getElementById('exercises-container');
const workoutVideo = document.getElementById('workout-video');
const videoContainer = document.getElementById('video-container');
const prevDayBtn = document.getElementById('prev-day');
const nextDayBtn = document.getElementById('next-day');
const startTimerBtn = document.getElementById('start-timer');
const resetTimerBtn = document.getElementById('reset-timer');
const timerMinutesDisplay = document.getElementById('timer-minutes');
const timerSecondsDisplay = document.getElementById('timer-seconds');
const progressModal = document.getElementById('progress-modal');
const closeModal = document.querySelector('.close-modal');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
  setupEventListeners();
  loadWorkoutDay(1);
});

function initializeApp() {
  // Load saved progress from localStorage alternative (using a simple object)
  if (!window.fitnessProgress) {
    window.fitnessProgress = {
      completedExercises: {},
      currentStreak: 0,
      totalWorkouts: 0
    };
  }
}

function setupEventListeners() {
  // Navigation toggle
  hamburger.addEventListener('click', toggleMobileMenu);
  
  // Day buttons
  dayButtons.forEach(button => {
    button.addEventListener('click', function() {
      const day = parseInt(this.dataset.day);
      switchWorkoutDay(day);
    });
  });
  
  // Navigation buttons
  prevDayBtn.addEventListener('click', () => navigateDay(-1));
  nextDayBtn.addEventListener('click', () => navigateDay(1));
  
  // Timer controls
  startTimerBtn.addEventListener('click', toggleTimer);
  resetTimerBtn.addEventListener('click', resetTimer);
  
  // Modal controls
  closeModal.addEventListener('click', closeProgressModal);
  
  // Smooth scrolling for navigation links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
      if (navMenu.classList.contains('active')) {
        toggleMobileMenu();
      }
    });
  });
  
  // Close mobile menu when clicking outside
  document.addEventListener('click', function(e) {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
      navMenu.classList.remove('active');
    }
  });
}

function toggleMobileMenu() {
  navMenu.classList.toggle('active');
}

function showWorkoutPlan() {
  document.getElementById('workout-nav').classList.remove('hidden');
  document.getElementById('workout-content').classList.remove('hidden');
  document.getElementById('workout-nav').scrollIntoView({ behavior: 'smooth' });
}

function switchWorkoutDay(day) {
  currentDay = day;
  
  // Update active day button
  dayButtons.forEach(btn => btn.classList.remove('active'));
  document.querySelector(`[data-day="${day}"]`).classList.add('active');
  
  loadWorkoutDay(day);
  
  // Scroll to workout content
  document.getElementById('workout-content').scrollIntoView({ behavior: 'smooth' });
}

function loadWorkoutDay(day) {
  const dayData = workoutData[`day${day}`];
  if (!dayData) return;
  
  // Update title
  workoutTitle.textContent = `Day ${day} - ${dayData.title}`;
  
  // Load exercises
  loadExercises(dayData.exercises, day);
  
  // Load video
  loadWorkoutVideo(dayData.video);
  
  // Update timer
  timerMinutes = Math.floor(dayData.restTime / 60);
  timerSeconds = dayData.restTime % 60;
  updateTimerDisplay();
  
  // Update navigation buttons
  updateNavigationButtons();
}

function loadExercises(exercises, day) {
  exercisesContainer.innerHTML = '';
  
  exercises.forEach((exercise, index) => {
    const exerciseCard = createExerciseCard(exercise, day, index);
    exercisesContainer.appendChild(exerciseCard);
  });
}

function createExerciseCard(exercise, day, index) {
  const card = document.createElement('div');
  card.className = 'exercise-card';
  
  const exerciseId = `day${day}_exercise${index}`;
  const isCompleted = window.fitnessProgress.completedExercises[exerciseId] || false;
  
  card.innerHTML = `
    <div class="exercise-header">
      <div class="exercise-name">${exercise.name}</div>
      <div class="exercise-sets">${exercise.sets} x ${exercise.reps}</div>
    </div>
    <div class="exercise-description">${exercise.description}</div>
    <div class="exercise-progress">
      <input type="checkbox" class="exercise-checkbox" id="${exerciseId}" ${isCompleted ? 'checked' : ''}>
      <label for="${exerciseId}" class="exercise-label">Mark as completed</label>
    </div>
  `;
  
  // Add event listener for progress tracking
  const checkbox = card.querySelector('.exercise-checkbox');
  checkbox.addEventListener('change', function() {
    updateExerciseProgress(exerciseId, this.checked);
  });
  
  return card;
}

function loadWorkoutVideo(videoUrl) {
  if (videoUrl) {
    workoutVideo.src = videoUrl;
    videoContainer.style.display = 'block';
  } else {
    videoContainer.innerHTML = `
      <div class="video-placeholder">
        <p>💪 No specific video for this day - Focus on proper form and listen to your body!</p>
      </div>
    `;
  }
}

function updateExerciseProgress(exerciseId, completed) {
  window.fitnessProgress.completedExercises[exerciseId] = completed;
  
  // Calculate progress
  const totalExercises = Object.keys(window.fitnessProgress.completedExercises).length;
  const completedCount = Object.values(window.fitnessProgress.completedExercises).filter(Boolean).length;
  
  // Show progress notification
  if (completed) {
    showProgressNotification(`Great job! Exercise completed. Progress: ${completedCount}/${totalExercises}`);
  }
}

function showProgressNotification(message) {
  // Create temporary notification
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: var(--color-athletic-blue);
    color: var(--color-athletic-dark);
    padding: 1rem 1.5rem;
    border-radius: 8px;
    z-index: 1000;
    transform: translateX(100%);
    transition: transform 0.3s ease;
    font-weight: 600;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 100);
  
  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

function navigateDay(direction) {
  const newDay = currentDay + direction;
  if (newDay >= 1 && newDay <= 7) {
    switchWorkoutDay(newDay);
  }
}

function updateNavigationButtons() {
  prevDayBtn.disabled = currentDay === 1;
  nextDayBtn.disabled = currentDay === 7;
  
  prevDayBtn.style.opacity = currentDay === 1 ? '0.5' : '1';
  nextDayBtn.style.opacity = currentDay === 7 ? '0.5' : '1';
}

// Timer functionality
function toggleTimer() {
  if (isTimerRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
}

function startTimer() {
  if (timerMinutes === 0 && timerSeconds === 0) {
    resetTimer();
  }
  
  isTimerRunning = true;
  startTimerBtn.textContent = 'Pause Timer';
  
  timerInterval = setInterval(() => {
    if (timerSeconds > 0) {
      timerSeconds--;
    } else if (timerMinutes > 0) {
      timerMinutes--;
      timerSeconds = 59;
    } else {
      // Timer finished
      timerFinished();
      return;
    }
    updateTimerDisplay();
  }, 1000);
}

function pauseTimer() {
  isTimerRunning = false;
  startTimerBtn.textContent = 'Start Timer';
  clearInterval(timerInterval);
}

function resetTimer() {
  pauseTimer();
  const dayData = workoutData[`day${currentDay}`];
  timerMinutes = Math.floor(dayData.restTime / 60);
  timerSeconds = dayData.restTime % 60;
  updateTimerDisplay();
}

function timerFinished() {
  pauseTimer();
  showProgressNotification('⏰ Rest time complete! Ready for your next set?');
  
  // Play a simple beep sound (using audio context for browser compatibility)
  if (typeof AudioContext !== 'undefined' || typeof webkitAudioContext !== 'undefined') {
    const audioContext = new (AudioContext || webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 1);
  }
}

function updateTimerDisplay() {
  timerMinutesDisplay.textContent = timerMinutes.toString().padStart(2, '0');
  timerSecondsDisplay.textContent = timerSeconds.toString().padStart(2, '0');
}

function closeProgressModal() {
  progressModal.classList.add('hidden');
}

// Motivational quotes
const motivationalQuotes = [
  "The body achieves what the mind believes",
  "Push yourself because no one else is going to do it for you",
  "Great things never come from comfort zones",
  "Don't wish for it, work for it",
  "Your limitation is only your imagination",
  "Champions keep playing until they get it right",
  "Success is what comes after you stop making excuses"
];

function updateMotivationalQuote() {
  const quote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
  const quoteElement = document.querySelector('.motivational-quote');
  if (quoteElement) {
    quoteElement.textContent = `"${quote}"`;
  }
}

// Smooth scrolling enhancement
function smoothScrollTo(targetId) {
  const targetElement = document.querySelector(targetId);
  if (targetElement) {
    const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
    window.scrollTo({
      top: offsetTop,
      behavior: 'smooth'
    });
  }
}

// Intersection Observer for animation on scroll
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observe elements that should animate in
  document.querySelectorAll('.about-card, .nutrition-card, .contact-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// Initialize scroll animations after DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(setupScrollAnimations, 1000);
  updateMotivationalQuote();
});

// Update motivational quote every time workout day changes
function switchWorkoutDay(day) {
  currentDay = day;
  
  // Update active day button
  dayButtons.forEach(btn => btn.classList.remove('active'));
  document.querySelector(`[data-day="${day}"]`).classList.add('active');
  
  loadWorkoutDay(day);
  updateMotivationalQuote();
  
  // Scroll to workout content
  document.getElementById('workout-content').scrollIntoView({ behavior: 'smooth' });
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
  // Only activate shortcuts when not typing in input fields
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  
  switch(e.key) {
    case 'ArrowLeft':
      if (currentDay > 1) navigateDay(-1);
      break;
    case 'ArrowRight':
      if (currentDay < 7) navigateDay(1);
      break;
    case ' ':
      e.preventDefault();
      toggleTimer();
      break;
    case 'r':
      resetTimer();
      break;
  }
});

// Progress tracking enhancements
function calculateWeeklyProgress() {
  const weekProgress = {};
  
  for (let day = 1; day <= 7; day++) {
    const dayData = workoutData[`day${day}`];
    const dayExercises = dayData.exercises.length;
    let completedExercises = 0;
    
    for (let i = 0; i < dayExercises; i++) {
      const exerciseId = `day${day}_exercise${i}`;
      if (window.fitnessProgress.completedExercises[exerciseId]) {
        completedExercises++;
      }
    }
    
    weekProgress[`day${day}`] = {
      completed: completedExercises,
      total: dayExercises,
      percentage: Math.round((completedExercises / dayExercises) * 100)
    };
  }
  
  return weekProgress;
}

// Export functions for potential future use
window.fitnessApp = {
  showWorkoutPlan,
  switchWorkoutDay,
  calculateWeeklyProgress,
  resetTimer,
  toggleTimer
};