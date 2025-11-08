// Main Application Controller
class IBuddyApp {
    constructor() {
        this.aiAssistant = new AIAssistant();
        this.progressDashboard = new ProgressDashboard();
        this.examSimulator = new ExamSimulator();
        this.casGenerator = new CASGenerator();
        this.taskManager = new TaskManager();
        this.studentProfile = new StudentProfile();
        
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupQuickActions();
        this.loadUserProfile();
        this.setupDemoData();
        
        console.log('🚀 IBuddy PRO initialized successfully!');
    }

    setupNavigation() {
        // Navigation between sections
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                
                const sectionId = item.getAttribute('data-section');
                if (!sectionId) return;

                // Update active states
                document.querySelectorAll('.nav-item').forEach(nav => {
                    nav.classList.remove('active');
                });
                document.querySelectorAll('.content-section').forEach(section => {
                    section.classList.remove('active');
                });

                item.classList.add('active');
                
                const targetSection = document.getElementById(`${sectionId}-section`);
                if (targetSection) {
                    targetSection.classList.add('active');
                }

                // Special handling for specific sections
                if (sectionId === 'progress') {
                    this.progressDashboard.init();
                }
            });
        });
    }

    setupQuickActions() {
        document.addEventListener('click', (e) => {
            const actionBtn = e.target.closest('[data-action]');
            if (!actionBtn) return;

            const action = actionBtn.getAttribute('data-action');
            
            switch (action) {
                case 'ask-ai':
                    this.switchToSection('ai-assistant');
                    break;
                case 'add-task':
                    this.showAddTaskModal();
                    break;
                case 'simulate-exam':
                    this.examSimulator.showExamSelection();
                    break;
                case 'generate-cas':
                    this.casGenerator.showCASGenerator();
                    break;
            }
        });
    }

    switchToSection(sectionId) {
        document.querySelectorAll('.nav-item').forEach(nav => {
            nav.classList.remove('active');
        });
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });

        const navItem = document.querySelector(`[data-section="${sectionId}"]`);
        const targetSection = document.getElementById(`${sectionId}-section`);

        if (navItem && targetSection) {
            navItem.classList.add('active');
            targetSection.classList.add('active');
        }
    }

    loadUserProfile() {
        const profile = this.studentProfile.profile;
        
        // Update UI with profile data
        const userNameElement = document.getElementById('user-name');
        const userAvatarElement = document.getElementById('user-avatar');
        
        if (userNameElement) {
            userNameElement.textContent = profile.name;
        }
        
        if (userAvatarElement) {
            userAvatarElement.textContent = profile.name.split(' ').map(n => n[0]).join('').toUpperCase();
        }
    }

    setupDemoData() {
        // Add some demo tasks if no tasks exist
        if (this.taskManager.tasks.length === 0) {
            this.createDemoTasks();
        }

        // Add demo subjects if no subjects exist
        if (this.studentProfile.profile.subjects.length === 0) {
            this.createDemoSubjects();
        }
    }

    createDemoTasks() {
        const demoTasks = [
            {
                title: 'TOK Essay First Draft',
                subject: 'tok',
                deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
                description: 'Complete first draft of TOK essay on knowledge questions',
                priority: 'high'
            },
            {
                title: 'Math IA Data Analysis',
                subject: 'math',
                deadline: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString(),
                description: 'Analyze collected data for Mathematics Internal Assessment',
                priority: 'medium'
            },
            {
                title: 'Physics Lab Report',
                subject: 'physics',
                deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
                description: 'Write lab report for pendulum experiment',
                priority: 'high'
            },
            {
                title: 'CAS Project Documentation',
                subject: 'cas',
                deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
                description: 'Document CAS project progress and reflections',
                priority: 'medium'
            }
        ];

        demoTasks.forEach(task => this.taskManager.addTask(task));
        IBUtils.showNotification('Демо данные загружены!', 'success');
    }

    createDemoSubjects() {
        const demoSubjects = [
            { id: 'math', name: 'Mathematics AA HL', progress: 78, color: '#4361ee' },
            { id: 'physics', name: 'Physics HL', progress: 65, color: '#4ecdc4' },
            { id: 'chemistry', name: 'Chemistry HL', progress: 82, color: '#45b7d1' },
            { id: 'english', name: 'English Literature', progress: 70, color: '#feca57' },
            { id: 'history', name: 'History', progress: 75, color: '#ff9ff3' },
            { id: 'tok', name: 'Theory of Knowledge', progress: 45, color: '#ff6b6b' }
        ];

        demoSubjects.forEach(subject => {
            this.studentProfile.addSubject(subject);
        });
    }

    showAddTaskModal() {
        const modal = document.createElement('div');
        modal.className = 'task-modal';
        modal.innerHTML = `
            <div class="task-modal-content">
                <div class="task-modal-header">
                    <h3>➕ Добавить задание</h3>
                    <button class="close-modal">&times;</button>
                </div>
                
                <form id="add-task-form">
                    <div class="form-group">
                        <label for="task-title">Название задания</label>
                        <input type="text" id="task-title" required placeholder="Например: TOK Essay Draft">
                    </div>
                    
                    <div class="form-group">
                        <label for="task-subject">Предмет</label>
                        <select id="task-subject" required>
                            <option value="">Выберите предмет</option>
                            ${this.studentProfile.profile.subjects.map(subject => 
                                `<option value="${subject.id}">${subject.name}</option>`
                            ).join('')}
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label for="task-deadline">Срок выполнения</label>
                        <input type="datetime-local" id="task-deadline" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="task-priority">Приоритет</label>
                        <select id="task-priority">
                            <option value="low">Низкий</option>
                            <option value="medium" selected>Средний</option>
                            <option value="high">Высокий</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label for="task-description">Описание (необязательно)</label>
                        <textarea id="task-description" placeholder="Дополнительные детали..."></textarea>
                    </div>
                    
                    <div class="form-actions">
                        <button type="submit" class="btn-primary">Добавить задание</button>
                        <button type="button" class="btn-secondary" id="cancel-task">Отмена</button>
                    </div>
                </form>
            </div>
        `;

        this.addTaskModalStyles();
        document.body.appendChild(modal);

        // Setup event listeners
        modal.querySelector('.close-modal').addEventListener('click', () => modal.remove());
        modal.querySelector('#cancel-task').addEventListener('click', () => modal.remove());
        
        modal.querySelector('#add-task-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleAddTask(modal);
        });

        // Set minimum date to today
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        modal.querySelector('#task-deadline').min = tomorrow.toISOString().slice(0, 16);
    }

    handleAddTask(modal) {
        const form = modal.querySelector('#add-task-form');
        const formData = new FormData(form);

        const task = {
            title: formData.get('task-title') || document.getElementById('task-title').value,
            subject: formData.get('task-subject') || document.getElementById('task-subject').value,
            deadline: formData.get('task-deadline') || document.getElementById('task-deadline').value,
            priority: formData.get('task-priority') || document.getElementById('task-priority').value,
            description: formData.get('task-description') || document.getElementById('task-description').value
        };

        if (this.taskManager.addTask(task)) {
            IBUtils.showNotification('Задание успешно добавлено!', 'success');
            modal.remove();
            
            // Refresh dashboard
            this.progressDashboard.updateQuickStats();
            this.progressDashboard.renderTodayTasks();
            this.progressDashboard.renderDeadlines();
        } else {
            IBUtils.showNotification('Ошибка при добавлении задания', 'error');
        }
    }

    addTaskFromCAS(title, category) {
        const task = {
            title: title,
            subject: 'cas',
            deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
            description: `CAS проект: ${title}`,
            priority: 'medium'
        };

        if (this.taskManager.addTask(task)) {
            IBUtils.showNotification('CAS проект добавлен как задание!', 'success');
            
            // Refresh dashboard
            this.progressDashboard.updateQuickStats();
            this.progressDashboard.renderTodayTasks();
            this.progressDashboard.renderDeadlines();
        }
    }

    addTaskModalStyles() {
        if (document.querySelector('#task-modal-styles')) return;

        const styles = document.createElement('style');
        styles.id = 'task-modal-styles';
        styles.textContent = `
            .task-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                animation: fadeIn 0.3s ease;
            }

            .task-modal-content {
                background: white;
                border-radius: 20px;
                padding: 30px;
                max-width: 500px;
                width: 90%;
                max-height: 90vh;
                overflow-y: auto;
            }

            .task-modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 25px;
                padding-bottom: 15px;
                border-bottom: 2px solid var(--light-bg);
            }

            .task-modal-header h3 {
                margin: 0;
                color: var(--dark-text);
            }

            .form-group {
                margin-bottom: 20px;
            }

            .form-group label {
                display: block;
                margin-bottom: 8px;
                font-weight: 600;
                color: var(--dark-text);
            }

            .form-group input,
            .form-group select,
            .form-group textarea {
                width: 100%;
                padding: 12px 15px;
                border: 2px solid #e9ecef;
                border-radius: 8px;
                font-size: 1rem;
                transition: all 0.3s ease;
                font-family: inherit;
            }

            .form-group input:focus,
            .form-group select:focus,
            .form-group textarea:focus {
                outline: none;
                border-color: var(--ai-color);
                box-shadow: 0 0 0 3px rgba(0, 180, 216, 0.1);
            }

            .form-group textarea {
                resize: vertical;
                min-height: 80px;
            }

            .form-actions {
                display: flex;
                gap: 15px;
                justify-content: flex-end;
                margin-top: 25px;
            }
        `;

        document.head.appendChild(styles);
    }

    // Utility method to get app instance globally
    static getInstance() {
        if (!window.ibuddyApp) {
            window.ibuddyApp = new IBuddyApp();
        }
        return window.ibuddyApp;
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.ibuddyApp = new IBuddyApp();
    
    // Make sure all sections are properly hidden/shown
    setTimeout(() => {
        const activeSection = document.querySelector('.content-section.active');
        if (!activeSection) {
            document.getElementById('dashboard-section').classList.add('active');
        }
    }, 100);
});

// Export for global access
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { IBuddyApp, AIAssistant, ProgressDashboard, ExamSimulator, CASGenerator };
}