// AI Assistant Module
class AIAssistant {
    constructor() {
        this.knowledgeBase = this.createKnowledgeBase();
        this.conversationHistory = [];
        this.setupEventListeners();
    }

    createKnowledgeBase() {
        return {
            'cas_generator': {
                patterns: ['cas', 'проект', 'генератор', 'идеи', 'creativity', 'activity', 'service'],
                response: `🌟 <strong>Генератор CAS проектов - Персонализированные идеи:</strong>

<div class="ai-tip">
🎨 <strong>Creativity проекты для IT-студентов:</strong>
• <strong>Разработка образовательного приложения</strong> для младших студентов по математике
• <strong>Создание школьного портала</strong> с ресурсами для IB
• <strong>Ведение IT-блога</strong> о программировании для начинающих
• <strong>Организация хакатона</strong> для решения школьных проблем
</div>

<div class="ai-success">
⚽ <strong>Activity проекты с измеримыми результатами:</strong>
• <strong>Подготовка к полумарафону 21км</strong> с трекингом прогресса
• <strong>Создание школьного клуба йоги</strong> с регулярными занятиями
• <strong>Тренировка школьной команды</strong> по волейболу/баскетболу
• <strong>Челлендж "1000 км за год"</strong> - бег, велосипед, плавание
</div>

<div class="ai-warning">
🤝 <strong>Service проекты с социальным воздействием:</strong>
• <strong>Волонтерство в онлайн-репетиторстве</strong> для детей из малообеспеченных семей
• <strong>Создание программы кибербезопасности</strong> для пожилых людей
• <strong>Экологический проект</strong> по снижению углеродного следа школы
• <strong>Организация IT-курсов</strong> для женщин в STEM
</div>

<strong>💡 Выберите направление, и я помогу разработать детальный план!</strong>`
            },

            'exam_simulator': {
                patterns: ['экзамен', 'симуляц', 'simulator', 'тренировк', 'пробник'],
                response: `🎮 <strong>AI Симулятор экзаменов IB - Режимы тренировки:</strong>

<div class="ai-tip">
🧮 <strong>Math AA HL Paper 1 (2 часа):</strong>
• <strong>Без калькулятора</strong> - чистые математические навыки
• <strong>10 сложных задач</strong> из всех тем syllabus
• <strong>AI анализ ошибок</strong> с рекомендациями
• <strong>Сравнение с эталонными решениями</strong>
</div>

<div class="ai-success">
⚛️ <strong>Physics HL Paper 2 (2.5 часа):</strong>
• <strong>Развернутые ответы</strong> на концептуальные вопросы
• <strong>Экспериментальные задачи</strong> с анализом данных
• <strong>Пошаговая проверка</strong> методов решения
• <strong>Фокус на оформление</strong> согласно критериям IB
</div>

<div class="ai-tip">
🔬 <strong>Chemistry HL Paper 3 (1.5 часа):</strong>
• <strong>Options topics</strong> на выбор
• <strong>Лабораторные техники</strong> и безопасность
• <strong>Анализ экспериментальных данных</strong>
• <strong>Связь теории с практикой</strong>
</div>

<strong>🚀 Какой экзамен хотите потренировать? Я создам персонализированный тест!</strong>`
            },

            'progress_analytics': {
                patterns: ['прогресс', 'аналитик', 'статистик', 'результат', 'прогноз'],
                response: `📊 <strong>AI Аналитика вашего прогресса:</strong>

<div class="ai-success">
🎯 <strong>Текущие показатели:</strong>
• <strong>Общий прогресс:</strong> 78% завершения программы
• <strong>Сильные стороны:</strong> Математика (85%), Химия (82%)
• <strong>Зоны роста:</strong> TOK (45%), Физика (65%)
• <strong>Прогнозируемый балл:</strong> 38/45 points
</div>

<div class="ai-tip">
📈 <strong>Рекомендации по улучшению:</strong>
• <strong>TOK эссе:</strong> Уделить 5 часов в неделю на структурирование
• <strong>Physics IA:</strong> Сфокусироваться на экспериментальной части
• <strong>Математика:</strong> Поддерживать текущий темп, добавить сложные задачи
• <strong>Время:</strong> Оптимизировать расписание для равномерного распределения нагрузки
</div>

<div class="ai-warning">
⚠️ <strong>Риски и дедлайны:</strong>
• <strong>TOK эссе:</strong> 14 дней до дедлайна - начать финальную версию
• <strong>Math IA:</strong> 21 день - завершить анализ данных
• <strong>CAS проекты:</strong> 2 проекта требуют документации
</div>

<strong>💡 Хотите детальный план улучшения на следующую неделю?</strong>`
            },

            'university_predictor': {
                patterns: ['университет', 'вуз', 'поступлен', 'прием', 'application'],
                response: `🎓 <strong>AI Предиктор университетов и планировщик поступления:</strong>

<div class="ai-success">
🏆 <strong>Топ-рекомендации (прогноз 38/45):</strong>
• <strong>University of Toronto</strong> - 85% шанс поступления
• <strong>University of British Columbia</strong> - 80% шанс
• <strong>University of Amsterdam</strong> - 75% шанс
• <strong>University of Sydney</strong> - 70% шанс
</div>

<div class="ai-tip">
📅 <strong>План поступления на 2024:</strong>
• <strong>Сентябрь-Октябрь:</strong> Подготовка мотивационных писем
• <strong>Ноябрь:</strong> Подача early applications
• <strong>Декабрь-Январь:</strong> Основные дедлайны подачи
• <strong>Февраль-Март:</strong> Подготовка к интервью
• <strong>Апрель-Май:</strong> Финальные экзамены IB
</div>

<div class="ai-warning">
💡 <strong>Улучшение шансов:</strong>
• <strong>Довести балл до 40+</strong> - откроет Ivy League
• <strong>Усилить CAS профиль</strong> - лидерские проекты
• <strong>Подготовить портфолио</strong> - академические достижения
</div>

<strong>🚀 Какой университет вас интересует? Я создам детальный план поступления!</strong>`
            },

            'tok_essay': {
                patterns: ['tok', 'эссе', 'сочинение', 'theory of knowledge', 'knowledge question'],
                response: `📝 <strong>TOK Эссе - Полное руководство:</strong>

<div class="ai-tip">
🎯 <strong>Структура идеального TOK эссе (1600 слов):</strong>
• <strong>Введение (200 слов):</strong> Четкий Knowledge Question + его значимость
• <strong>Тело (1200 слов):</strong> 2-3 Areas of Knowledge с конкретными примерами
• <strong>Заключение (200 слов):</strong> Ответ на KQ + implications
</div>

<div class="ai-success">
💡 <strong>Советы по содержанию:</strong>
• Используйте реальные примеры из разных дисциплин
• Сравнивайте подходы естественных vs гуманитарных наук
• Анализируйте Ways of Knowing (восприятие, язык, разум)
• Покажите развитие вашего мышления
</div>

<div class="ai-warning">
⚠️ <strong>Частые ошибки:</strong>
• Слишком абстрактные рассуждения без примеров
• Неясный Knowledge Question
• Отсутствие связи между AOKs
• Плохая структура аргументов
</div>

<strong>Пример удачного KQ:</strong> "Насколько надежны эмоции как способ познания в истории и естественных науках?"`
            },

            'math_ia': {
                patterns: ['math ia', 'математика ia', 'math internal assessment', 'математика internal assessment'],
                response: `🧮 <strong>Mathematics IA - Исчерпывающее руководство:</strong>

<div class="ai-tip">
🔢 <strong>Лучшие темы для Math IA:</strong>
• Моделирование реальных процессов (рост населения, распространение болезней)
• Статистический анализ данных (спортивная статистика, социальные опросы)
• Геометрические преобразования и оптимизация
• Финансовая математика и инвестиции
• Вероятность и теория игр
</div>

<div class="ai-success">
📐 <strong>Критерии оценки (20 баллов):</strong>
• <strong>Presentation (4):</strong> Структура и ясность
• <strong>Mathematical Communication (4):</strong> Объяснение методов
• <strong>Personal Engagement (4):</strong> Ваш вклад и интерес
• <strong>Reflection (4):</strong> Анализ результатов и ограничений
• <strong>Use of Mathematics (4):</strong> Глубина математического анализа
</div>

<div class="ai-tip">
💡 <strong>Советы для успеха:</strong>
• Выбирайте тему, которая действительно интересует ЛИЧНО вас
• Используйте соответствующий вашему уровню математический аппарат
• Включайте графики, диаграммы, визуализации
• Анализируйте ограничения вашего исследования
• Получайте фидбэк от учителя на каждом этапе
</div>`
            },

            'time_management': {
                patterns: ['расписание', 'тайм', 'время', 'успевать', 'дедлайн', 'план'],
                response: `⏰ <strong>Тайм-менеджмент для IB студента:</strong>

<div class="ai-success">
📅 <strong>Идеальное недельное расписание:</strong>
<strong>Понедельник:</strong> Математика + Физика (сложные предметы утром)
<strong>Вторник:</strong> Химия + Биология  
<strong>Среда:</strong> Гуманитарные предметы + TOK
<strong>Четверг:</strong> Языки + повторение
<strong>Пятница:</strong> CAS + личные проекты
<strong>Суббота:</strong> Большие задачи (EE, IA)
<strong>Воскресенье:</strong> Отдых + планирование недели
</div>

<div class="ai-tip">
🍅 <strong>Техника Pomodoro для максимальной эффективности:</strong>
• 25 минут фокусированной работы
• 5 минут перерыва
• После 4 циклов - 15-30 минут отдыха
• Используйте таймер для дисциплины
</div>

<div class="ai-warning">
🚨 <strong>Борьба с прокрастинацией:</strong>
• Начинайте с самых сложных задач утром
• Разбивайте большие проекты на маленькие шаги
• Устраняйте отвлекающие факторы (телефон, соцсети)
• Используйте метод "2 минут" - если задача занимает меньше 2 минут, делайте сразу
</div>`
            },

            'default': {
                patterns: [],
                response: `🤖 <strong>IBuddy AI PRO:</strong> Я понял ваш запрос! 

Теперь я могу предложить вам:

<div class="ai-tip">
🎮 <strong>Инновационные функции:</strong>
• AI симулятор экзаменов с реалистичными условиями
• Генератор CAS проектов с персонализацией
• Предиктивная аналитика успеваемости
• Планировщик поступления в университеты
• Голосовой помощник (скоро)
• AR визуализации сложных концепций
</div>

<div class="ai-success">
📊 <strong>Умная аналитика:</strong>
• Предсказание финальных результатов
• Выявление зон роста
• Оптимизация расписания
• Трекер ментального здоровья
• Анализ стиля обучения
</div>

<div class="ai-tip">
🌟 <strong>Personalized Learning:</strong>
• Адаптация под ваш когнитивный стиль
• Рекомендации на основе биоритмов
• Геймификация процесса обучения
• Социальные features для collaboration
</div>

<strong>💡 Что хотите попробовать в первую очередь?</strong>`
            }
        };
    }

    setupEventListeners() {
        // Send message on button click
        document.getElementById('send-ai-message').addEventListener('click', () => {
            this.sendMessage();
        });

        // Send message on Enter (but allow Shift+Enter for new line)
        document.getElementById('ai-message-input').addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // Quick questions
        document.querySelectorAll('.quick-question').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const question = e.target.getAttribute('data-question');
                document.getElementById('ai-message-input').value = question;
                this.sendMessage();
            });
        });

        // Auto-resize textarea
        this.autoResizeTextarea();
    }

    autoResizeTextarea() {
        const textarea = document.getElementById('ai-message-input');
        textarea.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = (this.scrollHeight) + 'px';
        });
    }

    sendMessage() {
        const input = document.getElementById('ai-message-input');
        const message = input.value.trim();
        
        if (!message) return;

        this.addMessage(message, 'user');
        input.value = '';
        input.style.height = 'auto';

        this.showTypingIndicator();

        // Simulate AI thinking
        setTimeout(() => {
            this.removeTypingIndicator();
            const response = this.generateResponse(message);
            this.addMessage(response, 'bot');
            this.saveToHistory(message, response);
        }, 1500 + Math.random() * 1000);
    }

    addMessage(content, sender) {
        const chatMessages = document.getElementById('ai-chat-messages');
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `ai-message ${sender}-message`;
        
        const avatar = sender === 'user' ? '👤' : '🤖';
        const messageContent = sender === 'bot' ? content : content;

        messageDiv.innerHTML = `
            <div class="message-avatar">${avatar}</div>
            <div class="message-content">
                ${messageContent}
            </div>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    showTypingIndicator() {
        const chatMessages = document.getElementById('ai-chat-messages');
        
        const typingDiv = document.createElement('div');
        typingDiv.className = 'ai-message bot-message';
        typingDiv.id = 'typing-indicator';
        
        typingDiv.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-content typing-indicator">
                IBuddy AI PRO анализирует...
                <div class="typing-dots">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            </div>
        `;
        
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    removeTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    generateResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        
        // Find the best matching category
        let bestMatch = this.knowledgeBase.default;
        let bestScore = 0;

        for (const [category, data] of Object.entries(this.knowledgeBase)) {
            if (category === 'default') continue;
            
            let score = 0;
            data.patterns.forEach(pattern => {
                if (lowerMessage.includes(pattern)) {
                    score += pattern.length; // Longer patterns get more weight
                }
            });
            
            if (score > bestScore) {
                bestScore = score;
                bestMatch = data;
            }
        }

        return bestMatch.response;
    }

    saveToHistory(question, answer) {
        this.conversationHistory.push({
            question,
            answer,
            timestamp: new Date().toISOString()
        });

        // Keep only last 50 messages
        if (this.conversationHistory.length > 50) {
            this.conversationHistory = this.conversationHistory.slice(-50);
        }

        // Save to localStorage
        IBUtils.saveToStorage('conversation_history', this.conversationHistory);
    }

    loadHistory() {
        this.conversationHistory = IBUtils.loadFromStorage('conversation_history') || [];
        return this.conversationHistory;
    }

    clearHistory() {
        this.conversationHistory = [];
        IBUtils.clearStorage('conversation_history');
    }
}