// CAS Generator Module
class CASGenerator {
    constructor() {
        this.casIdeas = this.createCASIdeas();
        this.setupEventListeners();
    }

    createCASIdeas() {
        return {
            creativity: [
                {
                    title: "Образовательный YouTube канал",
                    description: "Создание канала с обучающими видео по школьным предметам",
                    duration: "6+ месяцев",
                    skills: ["Видеомонтаж", "Преподавание", "Креативное мышление"],
                    impact: "Высокий",
                    resources: ["Камера/смартфон", "Программа для монтажа", "YouTube аккаунт"]
                },
                {
                    title: "Школьный литературный журнал",
                    description: "Организация и выпуск журнала с работами студентов",
                    duration: "3-6 месяцев",
                    skills: ["Редактирование", "Дизайн", "Организация"],
                    impact: "Средний",
                    resources: ["Компьютер", "Принтер", "Редакционная команда"]
                },
                {
                    title: "Мобильное приложение для школы",
                    description: "Разработка приложения с расписанием и школьными новостями",
                    duration: "6+ месяцев",
                    skills: ["Программирование", "UI/UX дизайн", "Тестирование"],
                    impact: "Высокий",
                    resources: ["Компьютер", "Среда разработки", "Тестовые устройства"]
                }
            ],
            activity: [
                {
                    title: "Подготовка к полумарафону",
                    description: "Систематические тренировки для участия в забеге на 21 км",
                    duration: "4-6 месяцев",
                    skills: ["Дисциплина", "Выносливость", "Планирование"],
                    impact: "Высокий",
                    resources: ["Беговые кроссовки", "Тренировочный план", "Трекер активности"]
                },
                {
                    title: "Школьный клуб йоги",
                    description: "Организация регулярных занятий йогой для студентов",
                    duration: "3+ месяцев",
                    skills: ["Лидерство", "Преподавание", "Организация"],
                    impact: "Средний",
                    resources: ["Коврики для йоги", "Помещение", "Музыка"]
                },
                {
                    title: "Тренировка школьной команды",
                    description: "Тренировка младшей школьной команды по любому виду спорта",
                    duration: "3+ месяцев",
                    skills: ["Коучинг", "Мотивация", "Стратегия"],
                    impact: "Высокий",
                    resources: ["Спортивный инвентарь", "Помещение", "Поддержка тренера"]
                }
            ],
            service: [
                {
                    title: "Онлайн-репетиторство",
                    description: "Бесплатные занятия для детей из малообеспеченных семей",
                    duration: "6+ месяцев",
                    skills: ["Преподавание", "Коммуникация", "Эмпатия"],
                    impact: "Высокий",
                    resources: ["Компьютер", "Интернет", "Учебные материалы"]
                },
                {
                    title: "Экологический проект школы",
                    description: "Организация переработки и экологических акций в школе",
                    duration: "3-6 месяцев",
                    skills: ["Организация", "Экологическое сознание", "Лидерство"],
                    impact: "Высокий",
                    resources: ["Контейнеры для переработки", "Поддержка администрации", "Волонтеры"]
                },
                {
                    title: "Программа кибербезопасности",
                    description: "Обучение пожилых людей основам кибербезопасности",
                    duration: "3+ месяцев",
                    skills: ["Технические знания", "Обучение", "Терпение"],
                    impact: "Средний",
                    resources: ["Компьютерный класс", "Учебные материалы", "Волонтеры"]
                }
            ]
        };
    }

    setupEventListeners() {
        document.addEventListener('click', (e) => {
            if (e.target.closest('[data-action="generate-cas"]')) {
                this.showCASGenerator();
            }
        });
    }

    showCASGenerator() {
        // Switch to CAS section or show modal
        const casSection = document.getElementById('cas-section');
        if (casSection) {
            document.querySelectorAll('.content-section').forEach(section => {
                section.classList.remove('active');
            });
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.remove('active');
            });
            
            casSection.classList.add('active');
            document.querySelector('[data-section="cas"]').classList.add('active');
        } else {
            this.showCASModal();
        }
    }

    showCASModal() {
        const modal = document.createElement('div');
        modal.className = 'cas-modal';
        modal.innerHTML = `
            <div class="cas-modal-content">
                <div class="cas-modal-header">
                    <h2>🌟 Генератор CAS проектов</h2>
                    <button class="close-modal">&times;</button>
                </div>
                
                <div class="cas-categories-tabs">
                    <button class="cas-tab active" data-category="creativity">🎨 Creativity</button>
                    <button class="cas-tab" data-category="activity">⚽ Activity</button>
                    <button class="cas-tab" data-category="service">🤝 Service</button>
                </div>

                <div class="cas-ideas-container">
                    <div class="cas-category-content active" id="creativity-ideas">
                        ${this.renderCASIdeas('creativity')}
                    </div>
                    <div class="cas-category-content" id="activity-ideas">
                        ${this.renderCASIdeas('activity')}
                    </div>
                    <div class="cas-category-content" id="service-ideas">
                        ${this.renderCASIdeas('service')}
                    </div>
                </div>

                <div class="cas-personalization">
                    <h3>🎯 Персонализация идей</h3>
                    <div class="personalization-options">
                        <label>
                            <input type="checkbox" id="tech-interests"> Интересуюсь технологиями
                        </label>
                        <label>
                            <input type="checkbox" id="sports-interests"> Занимаюсь спортом
                        </label>
                        <label>
                            <input type="checkbox" id="art-interests"> Интересуюсь искусством
                        </label>
                    </div>
                    <button class="btn-primary" id="generate-personalized">Сгенерировать персонализированные идеи</button>
                </div>
            </div>
        `;

        this.addCASModalStyles();
        document.body.appendChild(modal);

        // Setup event listeners
        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.remove();
        });

        // Tab switching
        modal.querySelectorAll('.cas-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                modal.querySelectorAll('.cas-tab').forEach(t => t.classList.remove('active'));
                modal.querySelectorAll('.cas-category-content').forEach(c => c.classList.remove('active'));
                
                tab.classList.add('active');
                const category = tab.getAttribute('data-category');
                document.getElementById(`${category}-ideas`).classList.add('active');
            });
        });

        // Personalized generation
        modal.querySelector('#generate-personalized').addEventListener('click', () => {
            this.generatePersonalizedIdeas(modal);
        });
    }

    renderCASIdeas(category) {
        const ideas = this.casIdeas[category];
        return ideas.map(idea => `
            <div class="cas-idea-card">
                <div class="cas-idea-header">
                    <h4>${idea.title}</h4>
                    <span class="cas-duration">${idea.duration}</span>
                </div>
                <p class="cas-description">${idea.description}</p>
                <div class="cas-details">
                    <div class="cas-skills">
                        <strong>Навыки:</strong> ${idea.skills.join(', ')}
                    </div>
                    <div class="cas-impact">
                        <strong>Влияние:</strong> 
                        <span class="impact-${idea.impact.toLowerCase()}">${idea.impact}</span>
                    </div>
                    <div class="cas-resources">
                        <strong>Ресурсы:</strong> ${idea.resources.join(', ')}
                    </div>
                </div>
                <div class="cas-actions">
                    <button class="btn-small" onclick="ibuddyApp.addTaskFromCAS('${idea.title}', '${category}')">
                        Добавить как задачу
                    </button>
                    <button class="btn-small secondary" onclick="ibuddyApp.aiAssistant.addMessage('Нужна помощь с планированием проекта: ${idea.title}', 'user')">
                        Получить помощь AI
                    </button>
                </div>
            </div>
        `).join('');
    }

    generatePersonalizedIdeas(modal) {
        const techInterest = modal.querySelector('#tech-interests').checked;
        const sportsInterest = modal.querySelector('#sports-interests').checked;
        const artInterest = modal.querySelector('#art-interests').checked;

        let personalizedIdeas = { creativity: [], activity: [], service: [] };

        // Filter ideas based on interests
        Object.keys(this.casIdeas).forEach(category => {
            personalizedIdeas[category] = this.casIdeas[category].filter(idea => {
                if (techInterest && this.isTechRelated(idea)) return true;
                if (sportsInterest && this.isSportsRelated(idea)) return true;
                if (artInterest && this.isArtRelated(idea)) return true;
                return !techInterest && !sportsInterest && !artInterest; // Show all if no interests selected
            });
        });

        // Update the display
        Object.keys(personalizedIdeas).forEach(category => {
            const container = document.getElementById(`${category}-ideas`);
            if (container) {
                container.innerHTML = this.renderCASIdeasFromArray(personalizedIdeas[category]);
            }
        });

        IBUtils.showNotification('Персонализированные идеи сгенерированы!', 'success');
    }

    isTechRelated(idea) {
        const techKeywords = ['приложение', 'программирование', 'IT', 'компьютер', 'онлайн', 'YouTube', 'мобильное'];
        return techKeywords.some(keyword => 
            idea.title.toLowerCase().includes(keyword) || 
            idea.description.toLowerCase().includes(keyword)
        );
    }

    isSportsRelated(idea) {
        const sportsKeywords = ['спорт', 'тренировка', 'марафон', 'йога', 'бег', 'команда'];
        return sportsKeywords.some(keyword => 
            idea.title.toLowerCase().includes(keyword) || 
            idea.description.toLowerCase().includes(keyword)
        );
    }

    isArtRelated(idea) {
        const artKeywords = ['искусство', 'дизайн', 'творчество', 'литературный', 'журнал', 'арт'];
        return artKeywords.some(keyword => 
            idea.title.toLowerCase().includes(keyword) || 
            idea.description.toLowerCase().includes(keyword)
        );
    }

    renderCASIdeasFromArray(ideas) {
        if (ideas.length === 0) {
            return `
                <div class="no-ideas">
                    <i class="fas fa-lightbulb"></i>
                    <p>Нет идей по выбранным интересам. Попробуйте другие настройки!</p>
                </div>
            `;
        }

        return ideas.map(idea => `
            <div class="cas-idea-card">
                <div class="cas-idea-header">
                    <h4>${idea.title}</h4>
                    <span class="cas-duration">${idea.duration}</span>
                </div>
                <p class="cas-description">${idea.description}</p>
                <div class="cas-details">
                    <div class="cas-skills">
                        <strong>Навыки:</strong> ${idea.skills.join(', ')}
                    </div>
                    <div class="cas-impact">
                        <strong>Влияние:</strong> 
                        <span class="impact-${idea.impact.toLowerCase()}">${idea.impact}</span>
                    </div>
                </div>
                <div class="cas-actions">
                    <button class="btn-small" onclick="ibuddyApp.addTaskFromCAS('${idea.title}', '${idea.category}')">
                        Добавить как задачу
                    </button>
                </div>
            </div>
        `).join('');
    }

    addCASModalStyles() {
        if (document.querySelector('#cas-modal-styles')) return;

        const styles = document.createElement('style');
        styles.id = 'cas-modal-styles';
        styles.textContent = `
            .cas-modal {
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

            .cas-modal-content {
                background: white;
                border-radius: 20px;
                padding: 30px;
                max-width: 900px;
                max-height: 90vh;
                overflow-y: auto;
                width: 95%;
            }

            .cas-modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 25px;
                padding-bottom: 15px;
                border-bottom: 2px solid var(--light-bg);
            }

            .close-modal {
                background: none;
                border: none;
                font-size: 2rem;
                cursor: pointer;
                color: var(--light-text);
                transition: color 0.3s ease;
            }

            .close-modal:hover {
                color: var(--dark-text);
            }

            .cas-categories-tabs {
                display: flex;
                gap: 10px;
                margin-bottom: 25px;
                border-bottom: 2px solid var(--light-bg);
                padding-bottom: 15px;
            }

            .cas-tab {
                background: none;
                border: none;
                padding: 12px 20px;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.3s ease;
            }

            .cas-tab.active {
                background: var(--primary-color);
                color: white;
            }

            .cas-tab:hover:not(.active) {
                background: var(--light-bg);
            }

            .cas-category-content {
                display: none;
            }

            .cas-category-content.active {
                display: block;
            }

            .cas-ideas-container {
                margin-bottom: 30px;
            }

            .cas-idea-card {
                background: var(--light-bg);
                padding: 20px;
                border-radius: 12px;
                margin-bottom: 15px;
                border-left: 4px solid var(--cas-color);
            }

            .cas-idea-header {
                display: flex;
                justify-content: space-between;
                align-items: flex-start;
                margin-bottom: 10px;
            }

            .cas-idea-header h4 {
                margin: 0;
                color: var(--dark-text);
            }

            .cas-duration {
                background: var(--cas-color);
                color: white;
                padding: 4px 8px;
                border-radius: 12px;
                font-size: 0.8rem;
                font-weight: 500;
            }

            .cas-description {
                margin-bottom: 15px;
                line-height: 1.5;
            }

            .cas-details {
                margin-bottom: 15px;
            }

            .cas-details > div {
                margin-bottom: 8px;
                font-size: 0.9rem;
            }

            .impact-high {
                color: #4caf50;
                font-weight: bold;
            }

            .impact-medium {
                color: #ff9800;
                font-weight: bold;
            }

            .cas-actions {
                display: flex;
                gap: 10px;
            }

            .btn-small {
                padding: 8px 15px;
                font-size: 0.8rem;
                border: none;
                border-radius: 6px;
                cursor: pointer;
                transition: all 0.3s ease;
            }

            .btn-small:not(.secondary) {
                background: var(--primary-color);
                color: white;
            }

            .btn-small.secondary {
                background: var(--light-bg);
                color: var(--dark-text);
                border: 1px solid #e9ecef;
            }

            .btn-small:hover {
                transform: translateY(-1px);
            }

            .cas-personalization {
                background: var(--light-bg);
                padding: 20px;
                border-radius: 12px;
                margin-top: 25px;
            }

            .personalization-options {
                display: flex;
                flex-wrap: wrap;
                gap: 15px;
                margin: 15px 0;
            }

            .personalization-options label {
                display: flex;
                align-items: center;
                gap: 8px;
                cursor: pointer;
            }

            .no-ideas {
                text-align: center;
                padding: 40px;
                color: var(--light-text);
            }

            .no-ideas i {
                font-size: 3rem;
                margin-bottom: 15px;
                color: var(--cas-color);
            }
        `;

        document.head.appendChild(styles);
    }

    // Method to get CAS ideas for a specific category
    getIdeasForCategory(category, limit = 3) {
        return this.casIdeas[category]?.slice(0, limit) || [];
    }

    // Method to add a custom CAS idea
    addCustomIdea(category, idea) {
        if (this.casIdeas[category]) {
            this.casIdeas[category].push(idea);
            return true;
        }
        return false;
    }
}