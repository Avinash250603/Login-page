// Get user data from localStorage
const userData = JSON.parse(localStorage.getItem('userData'));

// DOM Elements
const userName = document.getElementById('userName');
const welcomeUserName = document.getElementById('welcomeUserName');
const profileName = document.getElementById('profileName');
const profileEmail = document.getElementById('profileEmail');
const logoutBtn = document.getElementById('logoutBtn');
const profileLogout = document.getElementById('profileLogout');
const notificationBtn = document.getElementById('notificationBtn');
const userProfile = document.getElementById('userProfile');
const notificationDropdown = document.getElementById('notificationDropdown');
const profileDropdown = document.getElementById('profileDropdown');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

// Check if user is logged in
if (!userData) {
    window.location.href = 'index.html';
} else {
    initializeDashboard();
}

// Initialize Dashboard
function initializeDashboard() {
    const name = userData.name || 'Student';
    const email = userData.email || 'student@example.com';
    
    // Update user info in header
    userName.textContent = name;
    welcomeUserName.textContent = name;
    profileName.textContent = name;
    profileEmail.textContent = email;
    
    // Load dashboard data
    loadCurrentCourses();
    loadRecentActivity();
    loadUpcomingAssignments();
    loadRecentAchievements();
    loadRecommendedCourses();
    loadNotifications();
    
    // Update stats
    updateStats();
}

// Sample Data
const sampleCourses = [
    {
        id: 1,
        title: 'HTML & CSS Fundamentals',
        progress: 85,
        thumbnail: '🌐',
        nextLesson: 'CSS Grid Layout',
        totalLessons: 24,
        completedLessons: 20
    },
    {
        id: 2,
        title: 'JavaScript Essentials',
        progress: 60,
        thumbnail: '⚡',
        nextLesson: 'Async/Await',
        totalLessons: 30,
        completedLessons: 18
    },
    {
        id: 3,
        title: 'React Development',
        progress: 35,
        thumbnail: '⚛️',
        nextLesson: 'State Management',
        totalLessons: 28,
        completedLessons: 10
    }
];

const sampleActivities = [
    {
        type: 'completed',
        title: 'Completed CSS Flexbox lesson',
        course: 'HTML & CSS Fundamentals',
        time: '2 hours ago',
        icon: '✅'
    },
    {
        type: 'started',
        title: 'Started JavaScript Functions module',
        course: 'JavaScript Essentials',
        time: '5 hours ago',
        icon: '🚀'
    },
    {
        type: 'assignment',
        title: 'Submitted Portfolio Project',
        course: 'HTML & CSS Fundamentals',
        time: '1 day ago',
        icon: '📝'
    },
    {
        type: 'completed',
        title: 'Completed React Components quiz',
        course: 'React Development',
        time: '2 days ago',
        icon: '🎯'
    }
];

const sampleAssignments = [
    {
        title: 'JavaScript Calculator Project',
        course: 'JavaScript Essentials',
        dueDate: '2024-01-15',
        urgent: false
    },
    {
        title: 'React Todo App',
        course: 'React Development',
        dueDate: '2024-01-12',
        urgent: true
    },
    {
        title: 'CSS Animation Challenge',
        course: 'HTML & CSS Fundamentals',
        dueDate: '2024-01-18',
        urgent: false
    }
];

const sampleAchievements = [
    {
        title: 'First Course',
        icon: '🏆',
        type: 'gold'
    },
    {
        title: 'Quick Learner',
        icon: '⚡',
        type: 'silver'
    },
    {
        title: 'Code Master',
        icon: '💻',
        type: 'bronze'
    },
    {
        title: '7 Day Streak',
        icon: '🔥',
        type: 'gold'
    }
];

const sampleRecommendations = [
    {
        title: 'Advanced JavaScript',
        description: 'Take your JS skills to the next level',
        duration: '6 weeks',
        rating: '4.8',
        thumbnail: '🚀'
    },
    {
        title: 'Node.js Backend',
        description: 'Build powerful server-side applications',
        duration: '8 weeks',
        rating: '4.9',
        thumbnail: '🔧'
    },
    {
        title: 'UI/UX Design',
        description: 'Create beautiful user interfaces',
        duration: '5 weeks',
        rating: '4.7',
        thumbnail: '🎨'
    }
];

const sampleNotifications = [
    {
        title: 'New assignment available',
        text: 'JavaScript Calculator Project has been assigned',
        time: '1 hour ago',
        unread: true
    },
    {
        title: 'Course update',
        text: 'New lessons added to React Development course',
        time: '3 hours ago',
        unread: true
    },
    {
        title: 'Achievement unlocked',
        text: 'You earned the "Quick Learner" badge!',
        time: '1 day ago',
        unread: false
    }
];

// Load Functions
function loadCurrentCourses() {
    const container = document.getElementById('currentCourses');
    container.innerHTML = '';
    
    sampleCourses.forEach(course => {
        const courseElement = document.createElement('div');
        courseElement.className = 'course-item';
        courseElement.innerHTML = `
            <div class="course-thumbnail">${course.thumbnail}</div>
            <div class="course-info">
                <h4>${course.title}</h4>
                <p>Next: ${course.nextLesson}</p>
                <div class="course-progress">
                    <div class="course-progress-bar" style="width: ${course.progress}%"></div>
                </div>
            </div>
        `;
        courseElement.addEventListener('click', () => {
            alert(`Opening ${course.title} course...`);
        });
        container.appendChild(courseElement);
    });
}

function loadRecentActivity() {
    const container = document.getElementById('recentActivity');
    container.innerHTML = '';
    
    sampleActivities.forEach(activity => {
        const activityElement = document.createElement('div');
        activityElement.className = 'activity-item';
        activityElement.innerHTML = `
            <div class="activity-icon ${activity.type}">
                ${activity.icon}
            </div>
            <div class="activity-info">
                <h5>${activity.title}</h5>
                <p>${activity.course} • ${activity.time}</p>
            </div>
        `;
        container.appendChild(activityElement);
    });
}

function loadUpcomingAssignments() {
    const container = document.getElementById('upcomingAssignments');
    container.innerHTML = '';
    
    sampleAssignments.forEach(assignment => {
        const dueDate = new Date(assignment.dueDate);
        const today = new Date();
        const daysLeft = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
        
        const assignmentElement = document.createElement('div');
        assignmentElement.className = `assignment-item ${assignment.urgent ? 'urgent' : ''}`;
        assignmentElement.innerHTML = `
            <div class="assignment-header">
                <span class="assignment-title">${assignment.title}</span>
                <span class="assignment-due ${assignment.urgent ? 'urgent' : ''}">
                    ${daysLeft > 0 ? `${daysLeft} days left` : 'Overdue'}
                </span>
            </div>
            <div class="assignment-course">${assignment.course}</div>
        `;
        container.appendChild(assignmentElement);
    });
}

function loadRecentAchievements() {
    const container = document.getElementById('recentAchievements');
    container.innerHTML = '';
    
    sampleAchievements.forEach(achievement => {
        const achievementElement = document.createElement('div');
        achievementElement.className = 'achievement-item';
        achievementElement.innerHTML = `
            <div class="achievement-icon ${achievement.type}">
                ${achievement.icon}
            </div>
            <div class="achievement-title">${achievement.title}</div>
        `;
        container.appendChild(achievementElement);
    });
}

function loadRecommendedCourses() {
    const container = document.getElementById('recommendedCourses');
    container.innerHTML = '';
    
    sampleRecommendations.forEach(course => {
        const courseElement = document.createElement('div');
        courseElement.className = 'recommendation-item';
        courseElement.innerHTML = `
            <div class="recommendation-thumbnail">${course.thumbnail}</div>
            <div class="recommendation-info">
                <h5>${course.title}</h5>
                <p>${course.description}</p>
                <div class="recommendation-meta">
                    <span>${course.duration}</span>
                    <span>⭐ ${course.rating}</span>
                </div>
            </div>
        `;
        courseElement.addEventListener('click', () => {
            alert(`Enrolling in ${course.title}...`);
        });
        container.appendChild(courseElement);
    });
}

function loadNotifications() {
    const container = document.getElementById('notificationList');
    container.innerHTML = '';
    
    sampleNotifications.forEach(notification => {
        const notificationElement = document.createElement('div');
        notificationElement.className = `notification-item ${notification.unread ? 'unread' : ''}`;
        notificationElement.innerHTML = `
            <div class="notification-title">${notification.title}</div>
            <div class="notification-text">${notification.text}</div>
            <div class="notification-time">${notification.time}</div>
        `;
        container.appendChild(notificationElement);
    });
}

function updateStats() {
    // Update stats with animation
    animateCounter('enrolledCourses', 3);
    animateCounter('completedCourses', 1);
    animateCounter('certificates', 2);
    animateCounter('learningStreak', 7);
}

function animateCounter(elementId, targetValue) {
    const element = document.getElementById(elementId);
    let currentValue = 0;
    const increment = targetValue / 20;
    
    const timer = setInterval(() => {
        currentValue += increment;
        if (currentValue >= targetValue) {
            currentValue = targetValue;
            clearInterval(timer);
        }
        element.textContent = Math.floor(currentValue);
    }, 50);
}

// Event Listeners
logoutBtn.addEventListener('click', handleLogout);
profileLogout.addEventListener('click', handleLogout);

function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('userData');
        alert('You have been logged out successfully!');
        window.location.href = 'index.html';
    }
}

// Dropdown toggles
notificationBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    notificationDropdown.classList.toggle('show');
    profileDropdown.classList.remove('show');
});

userProfile.addEventListener('click', (e) => {
    e.stopPropagation();
    profileDropdown.classList.toggle('show');
    notificationDropdown.classList.remove('show');
});

// Close dropdowns when clicking outside
document.addEventListener('click', () => {
    notificationDropdown.classList.remove('show');
    profileDropdown.classList.remove('show');
});

// Mobile menu toggle
mobileMenuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Mark all notifications as read
document.querySelector('.mark-all-read').addEventListener('click', () => {
    document.querySelectorAll('.notification-item.unread').forEach(item => {
        item.classList.remove('unread');
    });
    document.querySelector('.notification-badge').style.display = 'none';
});

// Add smooth scrolling
document.documentElement.style.scrollBehavior = 'smooth';

// Initialize tooltips and animations
document.addEventListener('DOMContentLoaded', () => {
    // Add entrance animations
    const cards = document.querySelectorAll('.dashboard-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

console.log('Student Dashboard Loaded Successfully!');
console.log('User Data:', userData);