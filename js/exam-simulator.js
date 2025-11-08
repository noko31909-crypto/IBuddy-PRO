// Exam Simulator Module
class ExamSimulator {
    constructor() {
        this.exams = this.createExamsDatabase();
        this.currentExam = null;
        this.setupEventListeners();
    }

    createExamsDatabase() {
        return {
            'math_p1': {
                id: 'math_p1',
                subject: 'Mathematics AA HL',
                paper: 'Paper 1',
                duration: 120, // minutes
                calculator: false,
                questions: [
                    {
                        id: 1,
                        type: 'short',
                        points: 6,
                        question: 'Solve the equation: 2x² - 5x - 3 = 0',
                        answer: 'x = 3, x = -0.5'
                    },
                    {
                        id: 2,
                        type: 'long',
                        points: 8,
                        question: 'Find the derivative of f(x) = 3x⁴ - 2x³ + x - 5',
                        answer: "f'(x) = 12x³ - 6x² + 1"
                    }
                ]
            },
            'physics_p2': {
                id: 'physics_p2',
                subject: 'Physics HL',
                paper: 'Paper 2',
                duration: 150,
                calculator: true,
                questions: [
                    {
                        id: 1,
                        type: 'multiple',
                        points: 4,
                        question: 'Which of the following is a vector quantity?',
                        options: ['Mass', 'Temperature', 'Velocity', 'Energy'],
                        answer: 'Velocity'
                    }
                ]
            }
        };
    }

    setupEventListeners() {
        // Exam buttons in the dashboard
        document.addEventListener('click', (e) => {
            if (e.target.closest('.exam-btn')) {
                const examId = e.target.closest('.exam-btn').getAttribute('data-paper');
                this.startExam(examId);
            }

            if (e.target.closest('[data-action="simulate-exam"]')) {
                this.showExamSelection();
            }
        });
    }

    startExam(examId) {
        this.currentExam = this.exams[examId];
        if (!this.currentExam) return;

        this.showExamInterface();
    }

    showExamInterface() {
        // Create exam modal
        const modal = this.createExamModal();
        document.body.appendChild(modal);
    }

    createExamModal() {
        const modal = document.createElement('div');
        modal.className = 'exam-modal';
        modal.innerHTML = `
            <div class="exam-modal-content">
                <div class="exam-header">
                    <h2>🎮 ${this.currentExam.subject} - ${this.currentExam.paper}</h2>
                    <div class="exam-timer" id="exam-timer">${this.formatTime(this.currentExam.duration * 60)}</div>
                </div>
                
                <div class="exam-instructions">
                    <div class="ai-warning">
                        <strong>Instructions:</strong>
                        • Time: ${this.currentExam.duration} minutes
                        • Calculator: ${this.currentExam.calculator ? 'Allowed' : 'Not allowed'}
                        • Answer all questions in the spaces provided
                    </div>
                </div>

                <div class="exam-questions" id="exam-questions">
                    ${this.renderQuestions()}
                </div>

                <div class="exam-actions">
                    <button class="btn-primary" id="submit-exam">Submit Answers</button>
                    <button class="btn-secondary" id="exit-exam">Exit Exam</button>
                </div>
            </div>
        `;

        // Add styles
        this.addExamStyles();

        // Setup event listeners
        modal.querySelector('#exit-exam').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#submit-exam').addEventListener('click', () => {
            this.submitExam(modal);
        });

        // Start timer
        this.startExamTimer(modal);

        return modal;
    }

    renderQuestions() {
        return this.currentExam.questions.map((q, index) => `
            <div class="exam-question">
                <div class="question-header">
                    <span class="question-number">Question ${index + 1}</span>
                    <span class="question-points">[${q.points} points]</span>
                </div>
                <div class="question-content">
                    <p>${q.question}</p>
                    ${q.type === 'multiple' ? this.renderMultipleChoice(q) : this.renderAnswerInput(q)}
                </div>
            </div>
        `).join('');
    }

    renderMultipleChoice(question) {
        return `
            <div class="multiple-choices">
                ${question.options.map((option, i) => `
                    <label class="choice-option">
                        <input type="radio" name="q${question.id}" value="${option}">
                        <span>${String.fromCharCode(65 + i)}) ${option}</span>
                    </label>
                `).join('')}
            </div>
        `;
    }

    renderAnswerInput(question) {
        return `
            <div class="answer-input">
                <textarea placeholder="Type your answer here..." rows="4"></textarea>
            </div>
        `;
    }

    startExamTimer(modal) {
        let timeLeft = this.currentExam.duration * 60; // Convert to seconds
        const timerElement = modal.querySelector('#exam-timer');

        const timer = setInterval(() => {
            timeLeft--;
            timerElement.textContent = this.formatTime(timeLeft);

            if (timeLeft <= 0) {
                clearInterval(timer);
                this.autoSubmitExam(modal);
            }

            // Warning when 5 minutes left
            if (timeLeft === 300) {
                this.showTimeWarning(modal);
            }
        }, 1000);

        // Store timer reference
        modal.examTimer = timer;
    }

    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    showTimeWarning(modal) {
        const warning = document.createElement('div');
        warning.className = 'time-warning';
        warning.innerHTML = `
            <div class="ai-warning">
                <i class="fas fa-exclamation-triangle"></i>
                <strong>Time Warning:</strong> 5 minutes remaining!
            </div>
        `;
        modal.querySelector('.exam-instructions').appendChild(warning);

        // Auto-remove after 10 seconds
        setTimeout(() => {
            warning.remove();
        }, 10000);
    }

    submitExam(modal) {
        clearInterval(modal.examTimer);
        const answers = this.collectAnswers(modal);
        this.showExamResults(answers, modal);
    }

    autoSubmitExam(modal) {
        const answers = this.collectAnswers(modal);
        this.showExamResults(answers, modal);
        
        // Show time up message
        IBUtils.showNotification('Time is up! Exam submitted automatically.', 'warning');
    }

    collectAnswers(modal) {
        const answers = [];
        const questions = modal.querySelectorAll('.exam-question');

        questions.forEach((questionEl, index) => {
            const question = this.currentExam.questions[index];
            let answer = '';

            if (question.type === 'multiple') {
                const selected = questionEl.querySelector('input[type="radio"]:checked');
                answer = selected ? selected.value : '';
            } else {
                const textarea = questionEl.querySelector('textarea');
                answer = textarea ? textarea.value : '';
            }

            answers.push({
                questionId: question.id,
                question: question.question,
                studentAnswer: answer,
                correctAnswer: question.answer,
                points: question.points
            });
        });

        return answers;
    }

    showExamResults(answers, modal) {
        const score = this.calculateScore(answers);
        const feedback = this.generateFeedback(answers, score);

        modal.querySelector('.exam-questions').innerHTML = `
            <div class="exam-results">
                <div class="results-header">
                    <h2>📊 Exam Results</h2>
                    <div class="score-display">
                        <div class="score-circle">${score.total}</div>
                        <div>out of ${score.max} points</div>
                    </div>
                </div>

                <div class="results-feedback">
                    ${feedback}
                </div>

                <div class="results-actions">
                    <button class="btn-primary" onclick="this.closest('.exam-modal').remove()">Close</button>
                    <button class="btn-secondary" onclick="this.closest('.exam-modal').remove(); ibuddyApp.aiAssistant.addMessage('Мне нужна помощь с ${this.currentExam.subject}', 'user')">Get AI Help</button>
                </div>
            </div>
        `;
    }

    calculateScore(answers) {
        let total = 0;
        let max = 0;

        answers.forEach(answer => {
            max += answer.points;
            // Simple scoring - in real implementation, this would be more sophisticated
            if (answer.studentAnswer.trim().toLowerCase() === answer.correctAnswer.toLowerCase()) {
                total += answer.points;
            } else if (answer.studentAnswer.trim() !== '') {
                total += answer.points * 0.5; // Partial credit
            }
        });

        return { total: Math.round(total), max };
    }

    generateFeedback(answers, score) {
        const percentage = (score.total / score.max) * 100;
        
        let feedback = `
            <div class="ai-success">
                <strong>Overall Performance:</strong> ${score.total}/${score.max} points (${percentage.toFixed(1)}%)
            </div>
        `;

        if (percentage >= 80) {
            feedback += `
                <div class="ai-tip">
                    <strong>Excellent work!</strong> You have a strong understanding of this material.
                    Consider challenging yourself with more advanced problems.
                </div>
            `;
        } else if (percentage >= 60) {
            feedback += `
                <div class="ai-tip">
                    <strong>Good effort!</strong> You're on the right track. Focus on:
                    • Reviewing fundamental concepts
                    • Practicing similar problems
                    • Improving time management
                </div>
            `;
        } else {
            feedback += `
                <div class="ai-warning">
                    <strong>Areas for improvement:</strong>
                    • Review basic concepts thoroughly
                    • Practice more problems regularly
                    • Seek help from your teacher or AI assistant
                    • Focus on understanding rather than memorizing
                </div>
            `;
        }

        return feedback;
    }

    addExamStyles() {
        if (document.querySelector('#exam-styles')) return;

        const styles = document.createElement('style');
        styles.id = 'exam-styles';
        styles.textContent = `
            .exam-modal {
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

            .exam-modal-content {
                background: white;
                border-radius: 20px;
                padding: 30px;
                max-width: 800px;
                max-height: 90vh;
                overflow-y: auto;
                width: 90%;
                position: relative;
            }

            .exam-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
                padding-bottom: 15px;
                border-bottom: 2px solid var(--light-bg);
            }

            .exam-timer {
                background: var(--warning-color);
                color: white;
                padding: 8px 15px;
                border-radius: 20px;
                font-weight: bold;
                font-size: 1.1rem;
            }

            .exam-questions {
                margin: 25px 0;
            }

            .exam-question {
                background: var(--light-bg);
                padding: 20px;
                border-radius: 12px;
                margin-bottom: 20px;
                border-left: 4px solid var(--primary-color);
            }

            .question-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 15px;
            }

            .question-number {
                font-weight: bold;
                color: var(--primary-color);
            }

            .question-points {
                color: var(--light-text);
                font-size: 0.9rem;
            }

            .multiple-choices {
                margin-top: 15px;
            }

            .choice-option {
                display: flex;
                align-items: center;
                padding: 10px;
                margin-bottom: 8px;
                background: white;
                border-radius: 8px;
                cursor: pointer;
                transition: background 0.3s ease;
            }

            .choice-option:hover {
                background: #e9ecef;
            }

            .choice-option input {
                margin-right: 10px;
            }

            .answer-input textarea {
                width: 100%;
                padding: 12px;
                border: 2px solid #e9ecef;
                border-radius: 8px;
                resize: vertical;
                font-family: inherit;
            }

            .answer-input textarea:focus {
                outline: none;
                border-color: var(--ai-color);
            }

            .exam-actions {
                display: flex;
                gap: 15px;
                justify-content: flex-end;
                margin-top: 25px;
            }

            .btn-secondary {
                background: var(--light-bg);
                color: var(--dark-text);
                border: 2px solid #e9ecef;
                padding: 12px 20px;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 600;
                transition: all 0.3s ease;
            }

            .btn-secondary:hover {
                background: #e9ecef;
            }

            .exam-results {
                text-align: center;
            }

            .results-header {
                margin-bottom: 30px;
            }

            .score-display {
                margin-top: 20px;
            }

            .time-warning {
                margin-top: 15px;
                animation: pulse 2s infinite;
            }

            @keyframes pulse {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.7; }
            }
        `;

        document.head.appendChild(styles);
    }

    showExamSelection() {
        // Switch to exams section
        const examsSection = document.getElementById('exams-section');
        if (examsSection) {
            document.querySelectorAll('.content-section').forEach(section => {
                section.classList.remove('active');
            });
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.remove('active');
            });
            
            examsSection.classList.add('active');
            document.querySelector('[data-section="exams"]').classList.add('active');
        }
    }
}