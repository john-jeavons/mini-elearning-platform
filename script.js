// Course data
const courses = [
    {
        id: 1,
        title: "JavaScript Fundamentals",
        description: "Learn the basics of JavaScript programming including variables, functions, and DOM manipulation.",
        duration: "6 hours",
        lessons: [
            { title: "Introduction to JavaScript", duration: "30 min" },
            { title: "Variables and Data Types", duration: "45 min" },
            { title: "Functions and Scope", duration: "1 hour" },
            { title: "DOM Manipulation", duration: "1.5 hours" },
            { title: "Events and Event Handling", duration: "1 hour" },
            { title: "Practical Project", duration: "1.25 hours" }
        ],
        level: "Beginner",
        completed: false
    },
    {
        id: 2,
        title: "CSS Grid & Flexbox",
        description: "Master modern CSS layout techniques with comprehensive coverage of Grid and Flexbox.",
        duration: "4 hours",
        lessons: [
            { title: "Introduction to CSS Layouts", duration: "20 min" },
            { title: "Flexbox Fundamentals", duration: "1 hour" },
            { title: "Advanced Flexbox", duration: "45 min" },
            { title: "CSS Grid Basics", duration: "1 hour" },
            { title: "Advanced Grid Techniques", duration: "45 min" },
            { title: "Building Responsive Layouts", duration: "30 min" }
        ],
        level: "Intermediate",
        completed: false
    },
    {
        id: 3,
        title: "React Development",
        description: "Build modern web applications using React, including hooks, state management, and component design.",
        duration: "8 hours",
        lessons: [
            { title: "React Introduction", duration: "45 min" },
            { title: "Components and JSX", duration: "1 hour" },
            { title: "State and Props", duration: "1.5 hours" },
            { title: "Event Handling", duration: "45 min" },
            { title: "React Hooks", duration: "2 hours" },
            { title: "Context API", duration: "1 hour" },
            { title: "Building a Complete App", duration: "1.75 hours" }
        ],
        level: "Advanced",
        completed: false
    },
    {
        id: 4,
        title: "Node.js Backend Development",
        description: "Learn server-side development with Node.js, Express, and database integration.",
        duration: "10 hours",
        lessons: [
            { title: "Node.js Fundamentals", duration: "1 hour" },
            { title: "Express.js Framework", duration: "1.5 hours" },
            { title: "REST API Development", duration: "2 hours" },
            { title: "Database Integration", duration: "2 hours" },
            { title: "Authentication & Security", duration: "1.5 hours" },
            { title: "Testing and Deployment", duration: "2 hours" }
        ],
        level: "Advanced",
        completed: false
    }
];

// User authentication state
let currentUser = null;

// DOM elements
const coursesList = document.getElementById('coursesList');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const logoutBtn = document.getElementById('logoutBtn');
const userSection = document.getElementById('userSection');
const loggedInSection = document.getElementById('loggedInSection');
const welcomeUser = document.getElementById('welcomeUser');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in
    checkAuthState();
    
    // Render courses
    renderCourses();
    
    // Set up event listeners
    setupEventListeners();
    
    // If on course detail page, load course details
    if (window.location.pathname.includes('course-detail.html')) {
        loadCourseDetail();
    }
});

// Check authentication state
function checkAuthState() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showLoggedInState();
    }
}

// Show logged in state
function showLoggedInState() {
    userSection.style.display = 'none';
    loggedInSection.style.display = 'flex';
    welcomeUser.textContent = `Welcome, ${currentUser.name}!`;
}

// Show logged out state
function showLoggedOutState() {
    userSection.style.display = 'flex';
    loggedInSection.style.display = 'none';
    currentUser = null;
    localStorage.removeItem('currentUser');
}

// Event listeners setup
function setupEventListeners() {
    // Modal controls
    const closeBtns = document.querySelectorAll('.close');
    closeBtns.forEach(btn => {
        btn.addEventListener('click', closeModals);
    });
    
    // Login/Signup buttons
    if (loginBtn) loginBtn.addEventListener('click', () => showModal('loginModal'));
    if (signupBtn) signupBtn.addEventListener('click', () => showModal('signupModal'));
    if (logoutBtn) logoutBtn.addEventListener('click', logout);
    
    // Form submissions
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    if (loginForm) loginForm.addEventListener('submit', handleLogin);
    if (signupForm) signupForm.addEventListener('submit', handleSignup);
    
    // Modal switching
    const switchToSignup = document.getElementById('switchToSignup');
    const switchToLogin = document.getElementById('switchToLogin');
    
    if (switchToSignup) switchToSignup.addEventListener('click', (e) => {
        e.preventDefault();
        closeModals();
        showModal('signupModal');
    });
    
    if (switchToLogin) switchToLogin.addEventListener('click', (e) => {
        e.preventDefault();
        closeModals();
        showModal('loginModal');
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModals();
        }
    });
}

// Modal functions
function showModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModals() {
    loginModal.style.display = 'none';
    signupModal.style.display = 'none';
}

// Authentication handlers
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simple authentication (in real app, this would be server-side)
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showLoggedInState();
        closeModals();
        alert('Login successful!');
    } else {
        alert('Invalid email or password');
    }
}

function handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    
    // Simple signup (in real app, this would be server-side)
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.find(u => u.email === email)) {
        alert('User already exists!');
        return;
    }
    
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    showLoggedInState();
    closeModals();
    alert('Signup successful!');
}

function logout() {
    showLoggedOutState();
    // Reset course completion status on logout
    courses.forEach(course => course.completed = false);
    localStorage.removeItem('courseProgress');
    renderCourses();
}

// Render courses on home page
function renderCourses() {
    if (!coursesList) return;
    
    // Load course progress
    const savedProgress = localStorage.getItem('courseProgress');
    if (savedProgress && currentUser) {
        const progress = JSON.parse(savedProgress);
        const userProgress = progress[currentUser.email];
        if (userProgress) {
            courses.forEach(course => {
                course.completed = userProgress.includes(course.id);
            });
        }
    }
    
    coursesList.innerHTML = courses.map(course => {
        const completionClass = course.completed ? 'completed' : '';
        return `
            <div class="course-card ${completionClass}" onclick="goToCourseDetail(${course.id})">
                <h4>${course.title}</h4>
                <p>${course.description}</p>
                <div class="course-meta">
                    <span>Duration: ${course.duration}</span>
                    <span>Level: ${course.level}</span>
                </div>
                <div class="course-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${course.completed ? '100' : '0'}%"></div>
                    </div>
                    <span class="${course.completed ? 'status-completed' : 'status-not-started'}">
                        ${course.completed ? 'Completed' : 'Not Started'}
                    </span>
                </div>
            </div>
        `;
    }).join('');
}

// Navigate to course detail
function goToCourseDetail(courseId) {
    window.location.href = `course-detail.html?id=${courseId}`;
}

// Load course detail page
function loadCourseDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = parseInt(urlParams.get('id'));
    const course = courses.find(c => c.id === courseId);
    
    if (!course) {
        document.getElementById('courseDetailContent').innerHTML = '<p>Course not found.</p>';
        return;
    }
    
    // Load course progress
    const savedProgress = localStorage.getItem('courseProgress');
    if (savedProgress && currentUser) {
        const progress = JSON.parse(savedProgress);
        const userProgress = progress[currentUser.email];
        if (userProgress) {
            course.completed = userProgress.includes(course.id);
        }
    }
    
    const courseDetailContent = document.getElementById('courseDetailContent');
    courseDetailContent.innerHTML = `
        <div class="course-header">
            <h2>${course.title}</h2>
            <p>${course.description}</p>
            <div class="course-meta">
                <span>Duration: ${course.duration}</span>
                <span>Level: ${course.level}</span>
                <span class="${course.completed ? 'status-completed' : 'status-not-started'}">
                    Status: ${course.completed ? 'Completed' : 'Not Started'}
                </span>
            </div>
        </div>
        
        <div class="lessons-section">
            <h3>Course Lessons</h3>
            <ul class="lessons-list">
                ${course.lessons.map(lesson => `
                    <li class="lesson-item">
                        <span class="lesson-title">${lesson.title}</span>
                        <span class="lesson-duration">${lesson.duration}</span>
                    </li>
                `).join('')}
            </ul>
        </div>
        
        <div class="completion-section">
            ${course.completed 
                ? '<button class="btn btn-completed" disabled>Course Completed ✓</button>'
                : `<button class="btn btn-success" onclick="markCourseCompleted(${course.id})">Mark as Completed</button>`
            }
        </div>
    `;
}

// Mark course as completed
function markCourseCompleted(courseId) {
    if (!currentUser) {
        alert('Please login to mark courses as completed');
        return;
    }
    
    const course = courses.find(c => c.id === courseId);
    if (course) {
        course.completed = true;
        
        // Save to localStorage
        const savedProgress = localStorage.getItem('courseProgress') || '{}';
        const progress = JSON.parse(savedProgress);
        
        if (!progress[currentUser.email]) {
            progress[currentUser.email] = [];
        }
        
        if (!progress[currentUser.email].includes(courseId)) {
            progress[currentUser.email].push(courseId);
        }
        
        localStorage.setItem('courseProgress', JSON.stringify(progress));
        
        // Reload the course detail
        loadCourseDetail();
        
        alert('Congratulations! Course marked as completed!');
    }
}

// Go back to home page
function goBack() {
    window.location.href = 'index.html';
}
