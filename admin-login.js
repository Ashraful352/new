// Admin Login System
class AdminLogin {
    constructor() {
        // Default admin credentials (you should change these in production)
        this.defaultAdmin = {
            username: 'admin',
            password: 'admin123',
            name: 'Website Owner'
        };
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.checkRememberedLogin();
    }

    bindEvents() {
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.login();
            });
        }
    }

    checkRememberedLogin() {
        const savedSession = localStorage.getItem('adminSession');
        if (savedSession) {
            const session = JSON.parse(savedSession);
            // Check if session is still valid (24 hours)
            if (Date.now() - session.timestamp < 24 * 60 * 60 * 1000) {
                this.redirectToDashboard(session.admin);
            }
        }
    }

    login() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        // Simple validation
        if (!username || !password) {
            this.showError('Please enter both username and password');
            return;
        }

        // Check credentials (in production, this would be server-side validation)
        if (username === this.defaultAdmin.username && password === this.defaultAdmin.password) {
            this.saveSession(this.defaultAdmin);
            this.redirectToDashboard(this.defaultAdmin);
        } else {
            this.showError('Invalid username or password');
        }
    }

    saveSession(admin) {
        const session = {
            admin: admin,
            timestamp: Date.now(),
            token: btoa(admin.username + ':' + Date.now()) // Simple token generation
        };
        localStorage.setItem('adminSession', JSON.stringify(session));
    }

    redirectToDashboard(admin) {
        // Save admin info for dashboard
        sessionStorage.setItem('currentAdmin', JSON.stringify(admin));
        
        // Redirect to dashboard
        window.location.href = 'dashboard.html';
    }

    showError(message) {
        // Remove any existing error
        const existingError = document.querySelector('.login-error');
        if (existingError) {
            existingError.remove();
        }

        // Create error element
        const errorElement = document.createElement('div');
        errorElement.className = 'login-error';
        errorElement.textContent = message;
        errorElement.style.cssText = `
            background: #fdedec;
            color: #e74c3c;
            padding: 12px;
            border-radius: 8px;
            margin-bottom: 20px;
            text-align: center;
            border: 1px solid #fadbd8;
        `;

        // Insert after the form header or before the form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.parentNode.insertBefore(errorElement, loginForm);
        }

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (errorElement.parentNode) {
                errorElement.parentNode.removeChild(errorElement);
            }
        }, 5000);
    }
}

// Initialize login system
document.addEventListener('DOMContentLoaded', () => {
    window.adminLogin = new AdminLogin();
});