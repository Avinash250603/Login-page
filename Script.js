const container = document.getElementById("container");
const registerBtn = document.getElementById("register");
const loginBtn = document.getElementById("login");
const signUpForm = document.getElementById("signUpForm");
const signInForm = document.getElementById("signInForm");
const loadingOverlay = document.getElementById("loadingOverlay");

// Toggle between sign up and sign in
registerBtn.addEventListener("click", () => {
    container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
    container.classList.remove("active");
});

// Show loading overlay
function showLoading() {
    loadingOverlay.classList.add("show");
}

// Hide loading overlay
function hideLoading() {
    loadingOverlay.classList.remove("show");
}

// Redirect to home page
function redirectToHome() {
    window.location.href = "home.html";
}

// Handle Sign Up Form
signUpForm.addEventListener("submit", function(e) {
    e.preventDefault();
    
    const name = document.getElementById("signUpName").value;
    const email = document.getElementById("signUpEmail").value;
    const password = document.getElementById("signUpPassword").value;
    
    if (name && email && password) {
        showLoading();
        
        // Simulate authentication process
        setTimeout(() => {
            hideLoading();
            
            // Store user data in localStorage (for demo purposes)
            localStorage.setItem("userData", JSON.stringify({
                name: name,
                email: email,
                loginTime: new Date().toISOString()
            }));
            
            // Redirect to home page
            redirectToHome();
        }, 2000);
    }
});

// Handle Sign In Form
signInForm.addEventListener("submit", function(e) {
    e.preventDefault();
    
    const email = document.getElementById("signInEmail").value;
    const password = document.getElementById("signInPassword").value;
    
    if (email && password) {
        showLoading();
        
        // Simulate authentication process
        setTimeout(() => {
            hideLoading();
            
            // Store user data in localStorage (for demo purposes)
            localStorage.setItem("userData", JSON.stringify({
                name: "User", // Default name for sign in
                email: email,
                loginTime: new Date().toISOString()
            }));
            
            // Redirect to home page
            redirectToHome();
        }, 2000);
    }
});

// Handle Social Login
document.querySelectorAll('.social-icons .icon').forEach(icon => {
    icon.addEventListener('click', function(e) {
        e.preventDefault();
        
        const provider = this.getAttribute('data-provider');
        showLoading();
        
        // Simulate social login process
        setTimeout(() => {
            hideLoading();
            
            // Store user data in localStorage (for demo purposes)
            localStorage.setItem("userData", JSON.stringify({
                name: `${provider.charAt(0).toUpperCase() + provider.slice(1)} User`,
                email: `user@${provider}.com`,
                loginTime: new Date().toISOString(),
                provider: provider
            }));
            
            // Redirect to home page
            redirectToHome();
        }, 1500);
    });
});

// Add some interactive effects
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('focus', function() {
        this.style.boxShadow = '0 0 10px rgba(45, 160, 168, 0.3)';
    });
    
    input.addEventListener('blur', function() {
        this.style.boxShadow = 'none';
    });
});