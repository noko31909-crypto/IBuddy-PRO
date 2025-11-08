// Progress Dashboard Module
class ProgressDashboard {
    constructor() {
        this.studentProfile = new StudentProfile();
        this.taskManager = new TaskManager();
        this.init();
    }

    init() {
        this.renderProgressRings();
        this.updateQuickStats();
        this.renderTodayTasks();
        this.renderDeadlines();
        this.initProductivityChart();
    }

    renderProgressRings() {
        const progressGrid = document.getElementById('progress-grid');
        if (!progressGrid) return;

        const subjects = this.studentProfile.profile.subjects.length > 0 
            ? this.studentProfile.profile.subjects 
            : this.getDefaultSubjects();

        progressGrid.innerHTML = subjects.map(subject => `
            <div class="progress-ring">
                <canvas id="progress-${subject.id}" width="100" height="100"></canvas>
                <div>${subject.name}</div>
                <div style="font-weight: bold; color: var(--primary-color);">${subject.progress}%</div>
            </div>
        `).join('');

        // Render progress rings after DOM update
        setTimeout(() => {
            subjects.forEach(subject => {
                this.createProgressRing(`progress-${subject.id}`, subject.progress, subject.color);
            });
        }, 100);
    }

    getDefaultSubjects() {
        return [
            { id: 'math', name: 'Math AA HL', progress: 78, color: '#4361ee' },
            { id: 'physics', name: 'Physics HL', progress: 65, color: '#4ecdc4' },
            { id: 'chemistry', name: 'Chemistry HL', progress: 82, color: '#45b7d1' },
            { id: 'tok', name: 'TOK', progress: 45, color: '#ff6b6b' }
        ];
    }

    createProgressRing(canvasId, percent, color) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = 40;
        
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Background circle
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
        ctx.strokeStyle = '#e9ecef';
        ctx.lineWidth = 8;
        ctx.stroke();
        
        // Progress circle
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, -0.5 * Math.PI, (2 * Math.PI * percent/100) - 0.5 * Math.PI);
        ctx.strokeStyle = color;
        ctx.lineWidth = 8;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Percentage text
        ctx.fillStyle = color;
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${percent}%`, centerX, centerY);
    }

    updateQuickStats() {
        const tasks = this.taskManager.tasks;
        const completedTasks = tasks.filter(task => task.completed).length;
        const totalTasks = tasks.length;
        const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
        const urgentTasks = this.taskManager.getUrgentTasks().length;
        const casProjects = 3; // This would come from CAS manager

        // Update stats
        this.updateStat('stat-tasks', urgentTasks);
        this.updateStat('stat-progress', `${progress}%`);
        this.updateStat('stat-days', this.getDaysUntilExams());
        this.updateStat('stat-cas', casProjects);
    }

    updateStat(statId, value) {
        const element = document.getElementById(statId);
        if (element) {
            element.textContent = value;
        }
    }

    getDaysUntilExams() {
        // Mock exam date - would be configurable
        const examDate = new Date();
        examDate.setDate(examDate.getDate() + 24);
        return IBUtils.getDaysUntil(examDate.toISOString());
    }

    renderTodayTasks() {
        const container = document.getElementById('today-tasks');
        if (!container) return;

        const todayTasks = this.taskManager.getTodayTasks();
        
        if (todayTasks.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 30px; color: var(--light-text);">
                    <i class="fas fa-check-circle" style="font-size: 2rem; margin-bottom: 10px;"></i>
                    <p>Нет задач на сегодня! 🎉</p>
                </div>
            `;
            return;
        }

        container.innerHTML = todayTasks.map(task => `
            <div class="task-item ${IBUtils.isUrgent(task.deadline) ? 'urgent' : ''}">
                <div class="task-info">
                    <div class="task-title">${task.title}</div>
                    <div class="task-subject">${this.getSubjectName(task.subject)}</div>
                </div>
                <div class="task-deadline">
                    ${IBUtils.formatDateTime(task.deadline)}
                </div>
            </div>
        `).join('');
    }

    renderDeadlines() {
        const container = document.getElementById('deadlines-list');
        if (!container) return;

        const urgentTasks = this.taskManager.getUrgentTasks(7); // Next 7 days
        
        if (urgentTasks.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 15px; color: var(--light-text);">
                    <i class="fas fa-calendar-check"></i>
                    <p>Нет срочных дедлайнов</p>
                </div>
            `;
            return;
        }

        container.innerHTML = urgentTasks.map(task => `
            <div class="deadline-item">
                <div>
                    <div style="font-weight: 500;">${task.title}</div>
                    <div style="font-size: 0.8rem; color: var(--light-text);">
                        ${this.getSubjectName(task.subject)}
                    </div>
                </div>
                <div class="${IBUtils.isUrgent(task.deadline, 2) ? 'deadline-urgent' : ''}">
                    ${IBUtils.getDaysUntil(task.deadline)}д
                </div>
            </div>
        `).join('');
    }

    getSubjectName(subjectId) {
        const subjects = {
            'math': 'Math AA HL',
            'physics': 'Physics HL',
            'chemistry': 'Chemistry HL',
            'english': 'English LL',
            'history': 'History',
            'tok': 'TOK'
        };
        return subjects[subjectId] || subjectId;
    }

    initProductivityChart() {
        const ctx = document.getElementById('productivity-chart');
        if (!ctx) return;

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
                datasets: [{
                    label: 'Часы обучения',
                    data: [3.5, 4.2, 2.8, 3.9, 4.5, 1.5, 0.8],
                    borderColor: '#4361ee',
                    backgroundColor: 'rgba(67, 97, 238, 0.1)',
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#4361ee',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 5,
                        ticks: {
                            callback: function(value) {
                                return value + 'ч';
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                },
                interaction: {
                    mode: 'nearest',
                    axis: 'x',
                    intersect: false
                }
            }
        });
    }

    // Method to update progress when tasks are completed
    updateSubjectProgress(subjectId, progress) {
        const subject = this.studentProfile.profile.subjects.find(s => s.id === subjectId);
        if (subject) {
            subject.progress = progress;
            this.studentProfile.saveProfile();
            this.renderProgressRings();
        }
    }

    // Method to add new subject
    addSubjectToDashboard(subject) {
        this.studentProfile.addSubject(subject);
        this.renderProgressRings();
    }
}