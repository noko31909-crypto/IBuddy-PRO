// Utility functions for IBuddy PRO
class IBUtils {
    // Local Storage Management
    static saveToStorage(key, data) {
        try {
            localStorage.setItem(`ibuddy_${key}`, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('Storage error:', error);
            return false;
        }
    }

    static loadFromStorage(key) {
        try {
            const data = localStorage.getItem(`ibuddy_${key}`);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Storage error:', error);
            return null;
        }
    }

    static clearStorage(key) {
        try {
            localStorage.removeItem(`ibuddy_${key}`);
            return true;
        } catch (error) {
            console.error('Storage error:', error);
            return false;
        }
    }

    // Date and Time Utilities
    static formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    }

    static formatDateTime(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    static getDaysUntil(deadline) {
        const now = new Date();
        const target = new Date(deadline);
        const diff = target - now;
        return Math.ceil(diff / (1000 * 60 * 60 * 24));
    }

    static isToday(date) {
        const today = new Date();
        const target = new Date(date);
        return today.toDateString() === target.toDateString();
    }

    static isUrgent(deadline, daysThreshold = 3) {
        return this.getDaysUntil(deadline) <= daysThreshold;
    }

    // Progress Calculation
    static calculateProgress(completed, total) {
        return total > 0 ? Math.round((completed / total) * 100) : 0;
    }

    static predictIBScore(currentScores, effort = 'medium') {
        const multipliers = {
            low: 0.9,
            medium: 1.0,
            high: 1.1,
            very_high: 1.2
        };
        
        const baseScore = currentScores.reduce((sum, score) => sum + score, 0);
        const predicted = Math.min(45, Math.round(baseScore * multipliers[effort]));
        return predicted;
    }

    // DOM Utilities
    static createElement(tag, classes = [], attributes = {}) {
        const element = document.createElement(tag);
        element.classList.add(...classes);
        Object.keys(attributes).forEach(key => {
            element.setAttribute(key, attributes[key]);
        });
        return element;
    }

    static showNotification(message, type = 'info', duration = 5000) {
        const notification = this.createElement('div', ['notification', `notification-${type}`]);
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check' : type === 'warning' ? 'exclamation' : 'info'}"></i>
            ${message}
        `;

        // Add styles if not already added
        if (!document.querySelector('#notification-styles')) {
            const styles = this.createElement('style', [], { id: 'notification-styles' });
            styles.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: 15px 20px;
                    border-radius: 8px;
                    color: white;
                    z-index: 10000;
                    animation: slideInRight 0.3s ease;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
                    max-width: 400px;
                }
                .notification-success { background: #4CAF50; }
                .notification-warning { background: #ff9800; }
                .notification-error { background: #f44336; }
                .notification-info { background: var(--ai-color); }
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;
            document.head.appendChild(styles);
        }

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, duration);

        // Add slideOut animation
        if (!document.querySelector('#notification-animations')) {
            const animations = this.createElement('style', [], { id: 'notification-animations' });
            animations.textContent = `
                @keyframes slideOutRight {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(animations);
        }
    }

    // Data Generation
    static generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Validation
    static isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    static isValidDate(dateString) {
        const date = new Date(dateString);
        return date instanceof Date && !isNaN(date);
    }

    // Color Utilities
    static lightenColor(color, percent) {
        const num = parseInt(color.replace("#", ""), 16);
        const amt = Math.round(2.55 * percent);
        const R = (num >> 16) + amt;
        const G = (num >> 8 & 0x00FF) + amt;
        const B = (num & 0x0000FF) + amt;
        return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
            (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
            (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
    }

    // Array Utilities
    static groupBy(array, key) {
        return array.reduce((groups, item) => {
            const group = item[key];
            groups[group] = groups[group] || [];
            groups[group].push(item);
            return groups;
        }, {});
    }

    static sortBy(array, key, order = 'asc') {
        return array.sort((a, b) => {
            if (order === 'asc') {
                return a[key] > b[key] ? 1 : -1;
            } else {
                return a[key] < b[key] ? 1 : -1;
            }
        });
    }

    // String Utilities
    static capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    static truncate(str, length) {
        return str.length > length ? str.substring(0, length) + '...' : str;
    }
}

// Student Profile Management
class StudentProfile {
    constructor() {
        this.profile = this.loadProfile();
    }

    loadProfile() {
        return IBUtils.loadFromStorage('student_profile') || {
            id: IBUtils.generateId(),
            name: 'IB Student',
            email: '',
            subjects: [],
            targetScore: 38,
            interests: [],
            universityGoals: [],
            studyPreferences: {
                preferredStudyTime: 'morning',
                studySessionLength: 45,
                breakLength: 15
            },
            createdAt: new Date().toISOString()
        };
    }

    saveProfile() {
        return IBUtils.saveToStorage('student_profile', this.profile);
    }

    updateProfile(updates) {
        this.profile = { ...this.profile, ...updates };
        return this.saveProfile();
    }

    addSubject(subject) {
        if (!this.profile.subjects.find(s => s.id === subject.id)) {
            this.profile.subjects.push(subject);
            return this.saveProfile();
        }
        return false;
    }

    removeSubject(subjectId) {
        this.profile.subjects = this.profile.subjects.filter(s => s.id !== subjectId);
        return this.saveProfile();
    }
}

// Task Management
class TaskManager {
    constructor() {
        this.tasks = this.loadTasks();
    }

    loadTasks() {
        return IBUtils.loadFromStorage('tasks') || [];
    }

    saveTasks() {
        return IBUtils.saveToStorage('tasks', this.tasks);
    }

    addTask(task) {
        const newTask = {
            id: IBUtils.generateId(),
            title: task.title,
            subject: task.subject,
            deadline: task.deadline,
            description: task.description || '',
            completed: false,
            priority: task.priority || 'medium',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        this.tasks.push(newTask);
        this.saveTasks();
        return newTask;
    }

    completeTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.completed = true;
            task.updatedAt = new Date().toISOString();
            this.saveTasks();
            return true;
        }
        return false;
    }

    deleteTask(taskId) {
        this.tasks = this.tasks.filter(t => t.id !== taskId);
        return this.saveTasks();
    }

    getTasksBySubject(subjectId) {
        return this.tasks.filter(task => task.subject === subjectId);
    }

    getUrgentTasks(daysThreshold = 3) {
        return this.tasks.filter(task => 
            !task.completed && IBUtils.isUrgent(task.deadline, daysThreshold)
        );
    }

    getTodayTasks() {
        return this.tasks.filter(task => 
            !task.completed && IBUtils.isToday(task.deadline)
        );
    }

    getCompletedTasks() {
        return this.tasks.filter(task => task.completed);
    }
}