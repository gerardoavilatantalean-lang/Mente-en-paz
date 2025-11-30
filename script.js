// ==================== INICIALIZACIÓN ====================
document.addEventListener('DOMContentLoaded', function() {
    initParticles();
    initDarkMode();
    initScrollAnimations();
    initCuestionario();
    initCheckin();
    initBreathing();
    initChatbot();
    initMusicPlayer();
    initSocialShare();
});

// ==================== PARTÍCULAS ANIMADAS ====================
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 10 + 5;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// ==================== MODO OSCURO ====================
function initDarkMode() {
    const toggleBtn = document.getElementById('darkModeToggle');
    const body = document.body;
    const icon = toggleBtn.querySelector('i');
    
    // Cargar preferencia guardada
    const darkMode = localStorage.getItem('darkMode') === 'true';
    if (darkMode) {
        body.classList.add('dark-mode');
        icon.classList.replace('fa-moon', 'fa-sun');
    }
    
    toggleBtn.addEventListener('click', function() {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        
        if (isDark) {
            icon.classList.replace('fa-moon', 'fa-sun');
        } else {
            icon.classList.replace('fa-sun', 'fa-moon');
        }
        
        localStorage.setItem('darkMode', isDark);
    });
}

// ==================== ANIMACIONES AL SCROLL ====================
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.section-reveal').forEach(section => {
        observer.observe(section);
    });

    // Smooth scroll para enlaces
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ==================== CUESTIONARIO ====================
function initCuestionario() {
    const form = document.getElementById('formCuestionario');
    const estresInput = document.getElementById('estres');
    const estresValue = document.getElementById('estresValue');
    
    // Actualizar valor del slider
    estresInput.addEventListener('input', function() {
        estresValue.textContent = this.value;
        const percentage = (this.value - 1) / 9 * 100;
        estresValue.style.background = `linear-gradient(135deg, var(--primary) ${percentage}%, var(--secondary) ${percentage}%)`;
    });
    
    // Procesar formulario
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const animo = parseInt(document.getElementById('animo').value);
        const estres = parseInt(document.getElementById('estres').value);
        const sueno = parseInt(document.getElementById('sueno').value);
        const hablar = document.getElementById('hablar').value;
        
        const preocupaciones = Array.from(document.querySelectorAll('input[name="preocupacion"]:checked'))
            .map(cb => cb.value);
        
        let mensaje = '<h3>✨ Gracias por compartir cómo te sientes</h3>';
        let recomendaciones = '<h4>📋 Recursos recomendados para ti:</h4><ul>';
        
        // Análisis personalizado
        if (animo <= 2 || estres >= 8) {
            mensaje += '<p><strong>💙 Veo que las cosas están difíciles ahora.</strong> Es muy valiente de tu parte buscar ayuda. No estás solo/a en esto.</p>';
            recomendaciones += '<li>📞 <strong>URGENTE:</strong> Considera llamar a la Línea 113 para hablar con alguien de confianza ahora mismo</li>';
            recomendaciones += '<li>🏫 Habla con el psicólogo del colegio - están aquí para ayudarte</li>';
            recomendaciones += '<li>🧘 Prueba el ejercicio de respiración para calmar la ansiedad inmediata</li>';
        } else if (animo == 3 || estres >= 6) {
            mensaje += '<p><strong>😌 Parece que estás pasando por un momento regular.</strong> Está bien no estar bien todo el tiempo. Lo importante es que estás buscando ayuda.</p>';
            recomendaciones += '<li>🧘‍♀️ Prueba las técnicas de respiración cuando te sientas abrumado/a</li>';
            recomendaciones += '<li>📊 Usa el check-in diario para monitorear tus emociones</li>';
        } else {
            mensaje += '<p><strong>😊 Me alegra que estés bien.</strong> Cuidar tu salud mental es importante siempre, no solo cuando estamos mal.</p>';
            recomendaciones += '<li>💪 Sigue cuidándote con los hábitos de autocuidado diarios</li>';
            recomendaciones += '<li>📊 El check-in diario te ayudará a mantener el equilibrio</li>';
        }
        
        if (sueno >= 2) {
            recomendaciones += '<li>😴 <strong>Sueño:</strong> Evita pantallas 1 hora antes de dormir, mantén horarios regulares, prueba meditación nocturna</li>';
        }
        
        if (preocupaciones.includes('notas')) {
            recomendaciones += '<li>📚 <strong>Estrés académico:</strong> Divide tareas grandes en pequeñas, estudia en bloques de 25 min, recuerda que una nota no te define</li>';
        }
        
        if (preocupaciones.includes('autoestima')) {
            recomendaciones += '<li>💙 <strong>Autoestima:</strong> Tu valor no depende de cómo te ves. Haz una lista de tus cualidades positivas</li>';
        }
        
        if (preocupaciones.includes('familia')) {
            recomendaciones += '<li>👨‍👩‍👧 <strong>Familia:</strong> Los problemas familiares son difíciles. El psicólogo escolar puede ayudarte a procesarlos</li>';
        }
        
        if (preocupaciones.includes('amigos')) {
            recomendaciones += '<li>👥 <strong>Amistades:</strong> Las relaciones sociales son complejas a esta edad. No estás solo/a en esto</li>';
        }
        
        if (hablar === 'si') {
            recomendaciones += '<li>👥 <strong>Excelente decisión</strong> querer hablar. Busca al psicólogo escolar o llama al 113. Hablar ayuda más de lo que crees</li>';
        }
        
        recomendaciones += '<li>🎵 Prueba la música relajante en la sección de recursos</li>';
        recomendaciones += '<li>📖 Considera escribir un diario de emociones - ayuda a procesar lo que sientes</li>';
        recomendaciones += '</ul>';
        
        mensaje += recomendaciones;
        mensaje += '<p style="margin-top: 20px; padding: 15px; background: rgba(255,255,255,0.2); border-radius: 10px;"><strong>💡 Recuerda:</strong> Pedir ayuda es de valientes. Tu bienestar es importante. No estás solo/a en esto.</p>';
        mensaje += '<a href="#recursos" class="btn" style="margin-top: 20px;">Ver Todos los Recursos</a>';
        mensaje += '<a href="#ayuda" class="btn" style="margin-top: 20px; margin-left: 10px;">Buscar Ayuda Ahora</a>';
        
        const resultadoDiv = document.getElementById('resultado');
        resultadoDiv.innerHTML = mensaje;
        resultadoDiv.style.display = 'block';
        resultadoDiv.scrollIntoView({ behavior: 'smooth' });
    });
}

// ==================== CHECK-IN DIARIO ====================
function initCheckin() {
    const moodBtns = document.querySelectorAll('.mood-btn');
    let moodData = JSON.parse(localStorage.getItem('moodData')) || [];
    let chart = null;
    
    moodBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const mood = parseInt(this.dataset.mood);
            const today = new Date().toLocaleDateString();
            
            // Remover selección anterior
            moodBtns.forEach(b => b.classList.remove('selected'));
            this.classList.add('selected');
            
            // Guardar mood del día
            const existingIndex = moodData.findIndex(d => d.date === today);
            if (existingIndex !== -1) {
                moodData[existingIndex].mood = mood;
            } else {
                moodData.push({ date: today, mood: mood });
            }
            
            // Mantener solo últimos 7 días
            if (moodData.length > 7) {
                moodData = moodData.slice(-7);
            }
            
            localStorage.setItem('moodData', JSON.stringify(moodData));
            updateMoodChart();
            
            // Mensaje de confirmación
            const messages = {
                5: '¡Genial! Me alegra que estés tan bien 😄',
                4: '¡Qué bueno que estés bien! 🙂',
                3: 'Día normal, está bien 😐',
                2: 'Lamento que no te sientas bien 😟',
                1: 'Te entiendo, días difíciles pasan. Recuerda que puedes pedir ayuda 💙'
            };
            
            alert(messages[mood]);
        });
    });
    
    function updateMoodChart() {
        const ctx = document.getElementById('moodChart');
        if (!ctx) return;
        
        const labels = moodData.map(d => d.date);
        const data = moodData.map(d => d.mood);
        
        if (chart) {
            chart.destroy();
        }
        
        chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Tu estado de ánimo',
                    data: data,
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    tension: 0.4,
                    fill: true,
                    pointRadius: 6,
                    pointHoverRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 1,
                        max: 5,
                        ticks: {
                            stepSize: 1,
                            callback: function(value) {
                                const emojis = ['😢', '😟', '😐', '🙂', '😄'];
                                return emojis[value - 1];
                            }
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: true
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const emojis = ['😢 Muy mal', '😟 Mal', '😐 Normal', '🙂 Bien', '😄 Excelente'];
                                return emojis[context.parsed.y - 1];
                            }
                        }
                    }
                }
            }
        });
    }
    
    // Cargar mood del día actual
    const today = new Date().toLocaleDateString();
    const todayMood = moodData.find(d => d.date === today);
    if (todayMood) {
        const btn = document.querySelector(`.mood-btn[data-mood="${todayMood.mood}"]`);
        if (btn) btn.classList.add('selected');
    }
    
    updateMoodChart();
}

// ==================== EJERCICIO DE RESPIRACIÓN ====================
function initBreathing() {
    const circle = document.getElementById('breathingCircle');
    const text = document.getElementById('breathingText');
    const startBtn = document.getElementById('startBreathing');
    const stopBtn = document.getElementById('stopBreathing');
    let breathingInterval = null;
    
    startBtn.addEventListener('click', function() {
        startBreathingExercise();
        startBtn.style.display = 'none';
        stopBtn.style.display = 'inline-block';
    });
    
    stopBtn.addEventListener('click', function() {
        stopBreathingExercise();
        stopBtn.style.display = 'none';
        startBtn.style.display = 'inline-block';
    });
    
    function startBreathingExercise() {
        let phase = 0;
        const phases = [
            { text: 'Inhala', duration: 4000, class: 'inhale' },
            { text: 'Mantén', duration: 7000, class: 'hold' },
            { text: 'Exhala', duration: 8000, class: 'exhale' }
        ];
        
        function nextPhase() {
            const currentPhase = phases[phase];
            text.textContent = currentPhase.text;
            circle.className = 'breathing-circle ' + currentPhase.class;
            
            phase = (phase + 1) % phases.length;
            breathingInterval = setTimeout(nextPhase, currentPhase.duration);
        }
        
        nextPhase();
    }
    
    function stopBreathingExercise() {
        if (breathingInterval) {
            clearTimeout(breathingInterval);
            breathingInterval = null;
        }
        circle.className = 'breathing-circle';
        text.textContent = 'Listo';
    }
}

// ==================== CHATBOT ====================
function initChatbot() {
    const chatButton = document.getElementById('chatButton');
    const chatbot = document.getElementById('chatbot');
    const closeChat = document.getElementById('closeChat');
    const chatMessages = document.getElementById('chatMessages');
    const chatInput = document.getElementById('chatInput');
    const sendMessage = document.getElementById('sendMessage');
    
    chatButton.addEventListener('click', function() {
        chatbot.classList.add('active');
        if (chatMessages.children.length === 0) {
            addBotMessage('¡Hola! 👋 Soy tu asistente virtual. ¿En qué puedo ayudarte hoy?');
        }
    });
    
    closeChat.addEventListener('click', function() {
        chatbot.classList.remove('active');
    });
    
    sendMessage.addEventListener('click', sendUserMessage);
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendUserMessage();
        }
    });
    
    function sendUserMessage() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        addUserMessage(message);
        chatInput.value = '';
        
        setTimeout(() => {
            const response = getBotResponse(message);
            addBotMessage(response);
        }, 1000);
    }
    
    function addUserMessage(text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user';
        messageDiv.textContent = text;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    function addBotMessage(text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot';
        messageDiv.innerHTML = text;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    function getBotResponse(message) {
        const msg = message.toLowerCase();
        
        if (msg.includes('hola') || msg.includes('hey')) {
            return '¡Hola! 😊 ¿Cómo te sientes hoy?';
        }
        
        if (msg.includes('triste') || msg.includes('mal') || msg.includes('deprimido')) {
            return 'Lamento que te sientas así 💙. Está bien no estar bien. ¿Has probado el <a href="#respiracion">ejercicio de respiración</a>? También puedes <a href="#ayuda">buscar ayuda profesional</a>.';
        }
        
        if (msg.includes('ansiedad') || msg.includes('ansioso') || msg.includes('nervioso')) {
            return 'La ansiedad es muy común entre estudiantes. Te recomiendo: 1) Prueba el <a href="#respiracion">ejercicio 4-7-8</a>, 2) Escucha música relajante, 3) Si persiste, habla con el psicólogo escolar.';
        }
        
        if (msg.includes('estres') || msg.includes('examen') || msg.includes('tarea')) {
            return 'El estrés académico es normal, pero se puede manejar 📚. Tips: divide tareas grandes en pequeñas, estudia en bloques de 25 min, pide ayuda cuando la necesites. <a href="#recursos">Ver más recursos</a>';
        }
        
        if (msg.includes('dormir') || msg.includes('sueño') || msg.includes('insomnio')) {
            return 'El sueño es súper importante 😴. Tips: evita pantallas 1h antes de dormir, mantén horarios regulares, prueba meditación antes de acostarte. <a href="#recursos">Ver técnicas de relajación</a>';
        }
        
        if (msg.includes('ayuda') || msg.includes('hablar')) {
            return '¡Es excelente que quieras buscar ayuda! 💪 Tienes varias opciones: 📞 Línea 113 (24/7 gratis), 🏫 Psicólogo escolar, 🏥 Centro de salud. <a href="#ayuda">Ver más info</a>';
        }
        
        if (msg.includes('gracias')) {
            return '¡De nada! 😊 Recuerda: cuidar tu salud mental es importante. Estoy aquí si necesitas algo más.';
        }
        
        return 'Entiendo. Puedes: <br>- Hacer el <a href="#cuestionario">cuestionario de autoevaluación</a><br>- Ver <a href="#recursos">recursos útiles</a><br>- <a href="#ayuda">Buscar ayuda profesional</a><br>¿En qué más puedo ayudarte?';
    }
}

// ==================== REPRODUCTOR DE MÚSICA ====================
function initMusicPlayer() {
    const musicBtns = document.querySelectorAll('.music-btn');
    const stopMusicBtn = document.getElementById('stopMusic');
    const musicPlayer = document.getElementById('musicPlayer');
    let currentPlayer = null;
    
    const musicVideos = {
        nature: 'https://www.youtube.com/embed/lE6RYpe9IT0?autoplay=1',
        rain: 'https://www.youtube.com/embed/q76bMs-NwRk?autoplay=1',
        meditation: 'https://www.youtube.com/embed/inpok4MKVLM?autoplay=1'
    };
    
    musicBtns.forEach(btn => {
        if (btn.id !== 'stopMusic') {
            btn.addEventListener('click', function() {
                const type = this.dataset.type;
                playMusic(type);
            });
        }
    });
    
    stopMusicBtn.addEventListener('click', function() {
        stopMusic();
    });
    
    function playMusic(type) {
        const iframe = document.createElement('iframe');
        iframe.width = '100%';
        iframe.height = '200';
        iframe.src = musicVideos[type];
        iframe.allow = 'autoplay; encrypted-media';
        iframe.style.marginTop = '20px';
        iframe.style.borderRadius = '10px';
        
        musicPlayer.innerHTML = '';
        musicPlayer.appendChild(iframe);
        currentPlayer = iframe;
    }
    
    function stopMusic() {
        musicPlayer.innerHTML = '';
        currentPlayer = null;
    }
}

// ==================== COMPARTIR EN REDES ====================
function initSocialShare() {
    const shareBtns = document.querySelectorAll('.share-btn');
    const pageUrl = window.location.href;
    const pageTitle = 'Mente en Paz - Plataforma de Apoyo en Salud Mental';
    
    shareBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const platform = this.dataset.platform;
            let shareUrl = '';
            
            switch(platform) {
                case 'whatsapp':
                    shareUrl = `https://wa.me/?text=${encodeURIComponent(pageTitle + ' ' + pageUrl)}`;
                    break;
                case 'facebook':
                    shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`;
                    break;
                case 'twitter':
                    shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(pageTitle)}&url=${encodeURIComponent(pageUrl)}`;
                    break;
            }
            
            if (shareUrl) {
                window.open(shareUrl, '_blank', 'width=600,height=400');
            }
        });
    });
}