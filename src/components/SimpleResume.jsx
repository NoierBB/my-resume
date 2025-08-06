import { useState } from 'react';

const SimpleResume = () => {
  const [activeSection, setActiveSection] = useState('home');

  // Данные
  const personalInfo = {
    name: 'Дмитрий Шевченко',
    title: 'Full-Stack Developer',
    age: '19 лет',
    phone: '+7 (977) 775-704',
    email: 'shevchenko.dima2005@mail.ru',
    location: 'Реутов, Московская область',
    github: 'https://github.com/NoierBB',
    description: 'Молодой и амбициозный разработчик с страстью к инновациям. Специализируюсь на создании современных веб-приложений и цифровых решений.'
  };

  const skills = [
    { name: 'React', level: 85, color: '#61DAFB' },
    { name: 'JavaScript', level: 87, color: '#F7DF1E' },
    { name: 'Python', level: 92, color: '#3776AB' },
    { name: 'Node.js', level: 80, color: '#339933' },
    { name: 'HTML5', level: 95, color: '#E34F26' },
    { name: 'CSS3', level: 90, color: '#1572B6' },
    { name: 'Django', level: 80, color: '#092E20' },
    { name: 'Git', level: 80, color: '#F05032' },
    { name: 'SQL', level: 85, color: '#4479A1' },
    { name: 'Linux', level: 82, color: '#FCC624' }
  ];

  const projects = [
    {
      title: 'Practice',
      description: 'Коллекция учебных проектов и практических заданий для освоения основ программирования и различных технологий',
      tech: ['Python', 'JavaScript', 'HTML', 'CSS'],
      github: 'https://github.com/NoierBB/Practice'
    },
    {
      title: 'Diplom',
      description: 'Дипломный проект - современное веб-приложение, разработанное с использованием современных HTML5 и CSS3 технологий',
      tech: ['HTML5', 'CSS3', 'JavaScript'],
      github: 'https://github.com/NoierBB/diplom'
    },
    {
      title: 'SpecParkReact',
      description: 'React-приложение для управления специализированной парковкой с современным интерфейсом',
      tech: ['React', 'JavaScript', 'CSS3'],
      github: 'https://github.com/NoierBB/SpecParkReact'
    },
    {
      title: 'SellersR',
      description: 'Платформа для продавцов с системой управления товарами, разработанная на CSS3 с акцентом на стилизацию',
      tech: ['CSS3', 'JavaScript', 'HTML5'],
      github: 'https://github.com/NoierBB/sellersR'
    },
    {
      title: 'PythonGoals',
      description: 'Приложение для постановки и отслеживания личных целей, разработанное на Python с акцентом на простоту использования',
      tech: ['Python', 'SQLite'],
      github: 'https://github.com/NoierBB/pythonGoals'
    },
    {
      title: 'HelperBot',
      description: 'Telegram-бот помощник с множеством полезных функций, разработанный на Python с использованием Telegram API',
      tech: ['Python', 'Telegram API'],
      github: 'https://github.com/NoierBB/HelperBot'
    }
  ];

  // Функции
  const handleDownloadCV = () => {
    const cvData = `ДМИТРИЙ ШЕВЧЕНКО - FULL-STACK DEVELOPER
=====================================

КОНТАКТЫ:
📧 Email: ${personalInfo.email}
📱 Телефон: ${personalInfo.phone}
🌐 GitHub: ${personalInfo.github}
📍 Местоположение: ${personalInfo.location}

НАВЫКИ:
Frontend: React (85%), JavaScript (87%), HTML5 (95%), CSS3 (90%)
Backend: Python (92%), Node.js (80%), Django (80%)
Database: SQL (85%)
Tools: Git (80%), Linux (82%)

ПРОЕКТЫ:
${projects.map(p => `• ${p.title} - ${p.tech.join(', ')}`).join('\n')}

ОБРАЗОВАНИЕ:
Московский финансово-юридический университет (МФЮА)
Программирование в информационных системах
Выпуск: 2025`;
    
    const blob = new Blob([cvData], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Dmitry_Shevchenko_CV.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message')
    };
    
    const subject = `Обращение от ${data.name}`;
    const body = `Привет, Дмитрий!\n\n${data.message}\n\nС уважением,\n${data.name}\nEmail: ${data.email}`;
    const mailtoUrl = `mailto:shevchenko.dima2005@mail.ru?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    window.location.href = mailtoUrl;
    alert(`Спасибо за сообщение, ${data.name}! Почтовый клиент откроется для отправки.`);
    e.target.reset();
  };

  return (
    <div className="simple-resume">
      {/* Navigation */}
      <nav className="nav">
        <div className="nav-container">
          <div className="logo">Дмитрий Шевченко</div>
          <div className="nav-menu">
            <button onClick={() => setActiveSection('home')} className={activeSection === 'home' ? 'active' : ''}>
              Главная
            </button>
            <button onClick={() => setActiveSection('about')} className={activeSection === 'about' ? 'active' : ''}>
              О себе
            </button>
            <button onClick={() => setActiveSection('skills')} className={activeSection === 'skills' ? 'active' : ''}>
              Навыки
            </button>
            <button onClick={() => setActiveSection('projects')} className={activeSection === 'projects' ? 'active' : ''}>
              Проекты
            </button>
            <button onClick={() => setActiveSection('contact')} className={activeSection === 'contact' ? 'active' : ''}>
              Контакты
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {activeSection === 'home' && (
          <section className="hero">
            <div className="hero-content">
              <h1>Привет! Я {personalInfo.name}</h1>
              <h2>{personalInfo.title}</h2>
              <p>{personalInfo.description}</p>
              <div className="hero-buttons">
                <button onClick={() => setActiveSection('projects')} className="btn-primary">
                  Посмотреть проекты
                </button>
                <button onClick={handleDownloadCV} className="btn-secondary">
                  Скачать CV
                </button>
              </div>
            </div>
          </section>
        )}

        {activeSection === 'about' && (
          <section className="about">
            <h2>О себе</h2>
            <div className="about-content">
              <div className="about-text">
                <p>Молодой и амбициозный разработчик, который влюблен в создание цифровых решений. 
                Начал свой путь в программировании в 17 лет и с тех пор постоянно изучаю новые технологии.</p>
                <p>Специализируюсь на full-stack разработке, создании современных веб-приложений 
                и работе с передовыми технологиями.</p>
              </div>
              <div className="about-info">
                <div className="info-item">
                  <strong>Возраст:</strong> {personalInfo.age}
                </div>
                <div className="info-item">
                  <strong>Местоположение:</strong> {personalInfo.location}
                </div>
                <div className="info-item">
                  <strong>Email:</strong> {personalInfo.email}
                </div>
                <div className="info-item">
                  <strong>Телефон:</strong> {personalInfo.phone}
                </div>
                <div className="info-item">
                  <strong>GitHub:</strong> <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">NoierBB</a>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeSection === 'skills' && (
          <section className="skills">
            <h2>Технические навыки</h2>
            <div className="skills-grid">
              {skills.map((skill) => (
                <div key={skill.name} className="skill-item">
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-level">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div 
                      className="skill-progress" 
                      style={{
                        width: `${skill.level}%`,
                        backgroundColor: skill.color
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeSection === 'projects' && (
          <section className="projects">
            <h2>Мои проекты</h2>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <div key={index} className="project-card">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tech-tags">
                    {project.tech.map((tech) => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                    Посмотреть код →
                  </a>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeSection === 'contact' && (
          <section className="contact">
            <h2>Связаться со мной</h2>
            <div className="contact-content">
              <div className="contact-info">
                <h3>Контактная информация</h3>
                <div className="contact-item">
                  <strong>Email:</strong> <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                </div>
                <div className="contact-item">
                  <strong>Телефон:</strong> <a href={`tel:${personalInfo.phone}`}>{personalInfo.phone}</a>
                </div>
                <div className="contact-item">
                  <strong>GitHub:</strong> <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">NoierBB</a>
                </div>
              </div>
              
              <div className="contact-form">
                <h3>Отправить сообщение</h3>
                <form onSubmit={handleContactSubmit}>
                  <div className="form-group">
                    <label>Имя:</label>
                    <input type="text" name="name" required />
                  </div>
                  <div className="form-group">
                    <label>Email:</label>
                    <input type="email" name="email" required />
                  </div>
                  <div className="form-group">
                    <label>Сообщение:</label>
                    <textarea name="message" rows="5" required></textarea>
                  </div>
                  <button type="submit" className="btn-primary">Отправить</button>
                </form>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default SimpleResume;