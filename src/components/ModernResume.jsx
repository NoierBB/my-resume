import { useState, useEffect } from 'react';
import MatrixBg from './MatrixBg';

const ModernResume = () => {
  const [scrollY, setScrollY] = useState(0);
  const [navVisible, setNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      
      // Скрываем/показываем навбар
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setNavVisible(false);
      } else {
        setNavVisible(true);
      }
      setLastScrollY(currentScrollY);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Данные
  const personalInfo = {
    name: 'Дмитрий Шевченко',
    title: 'Full-Stack Developer',
    subtitle: 'Создаю цифровые решения будущего',
    age: '19 лет',
    birthDate: '28 мая 2005',
    phone: '+7 (977) 775-704',
    email: 'shevchenko.dima2005@mail.ru',
    location: 'Реутов, Московская область',
    github: 'https://github.com/NoierBB',
    description: 'Молодой и амбициозный разработчик с страстью к инновациям. Специализируюсь на создании современных веб-приложений и цифровых решений.'
  };

  const skills = [
    { name: 'React', level: 85, category: 'Frontend', color: '#61DAFB' },
    { name: 'JavaScript', level: 87, category: 'Frontend', color: '#F7DF1E' },
    { name: 'Python', level: 92, category: 'Backend', color: '#3776AB' },
    { name: 'Node.js', level: 80, category: 'Backend', color: '#339933' },
    { name: 'HTML5', level: 95, category: 'Frontend', color: '#E34F26' },
    { name: 'CSS3', level: 90, category: 'Frontend', color: '#1572B6' },
    { name: 'Django', level: 80, category: 'Backend', color: '#092E20' },
    { name: 'Git', level: 80, category: 'Tools', color: '#F05032' },
    { name: 'SQL', level: 85, category: 'Database', color: '#4479A1' },
    { name: 'Linux', level: 82, category: 'Tools', color: '#FCC624' }
  ];

  const projects = [
    {
      title: 'Practice',
      description: 'Коллекция учебных проектов и практических заданий для освоения основ программирования и различных технологий',
      tech: ['Python', 'JavaScript', 'HTML', 'CSS'],
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&h=300&fit=crop',
      status: 'Active',
      github: 'https://github.com/NoierBB/Practice'
    },
    {
      title: 'Diplom',
      description: 'Дипломный проект - современное веб-приложение, разработанное с использованием современных HTML5 и CSS3 технологий',
      tech: ['HTML5', 'CSS3', 'JavaScript'],
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&h=300&fit=crop',
      status: 'Development',
      github: 'https://github.com/NoierBB/diplom'
    },
    {
      title: 'SpecParkReact',
      description: 'React-приложение для управления специализированной парковкой с современным интерфейсом',
      tech: ['React', 'JavaScript', 'CSS3'],
      image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=500&h=300&fit=crop',
      status: 'Completed',
      github: 'https://github.com/NoierBB/SpecParkReact'
    },
    {
      title: 'SellersR',
      description: 'Платформа для продавцов с системой управления товарами, разработанная на CSS3 с акцентом на стилизацию',
      tech: ['CSS3', 'JavaScript', 'HTML5'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop',
      status: 'Active',
      github: 'https://github.com/NoierBB/sellersR'
    },
    {
      title: 'PythonGoals',
      description: 'Приложение для постановки и отслеживания личных целей, разработанное на Python с акцентом на простоту использования',
      tech: ['Python', 'SQLite'],
      image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=500&h=300&fit=crop',
      status: 'Completed',
      github: 'https://github.com/NoierBB/pythonGoals'
    },
    {
      title: 'HelperBot',
      description: 'Telegram-бот помощник с множеством полезных функций, разработанный на Python с использованием Telegram API',
      tech: ['Python', 'Telegram API'],
      image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=500&h=300&fit=crop',
      status: 'Active',
      github: 'https://github.com/NoierBB/HelperBot'
    }
  ];



  // Функции
  const handleDownloadCV = () => {
    const cvData = `
ДМИТРИЙ ШЕВЧЕНКО - FULL-STACK DEVELOPER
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
Выпуск: 2025
    `;
    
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

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message')
    };
    
    // Показываем лоадер
    const submitButton = e.target.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Отправляется...';
    submitButton.disabled = true;
    
    try {
      // Создаем mailto ссылку
      const subject = `Обращение от ${data.name}`;
      const body = `Привет, Дмитрий!\n\n${data.message}\n\nС уважением,\n${data.name}\nEmail: ${data.email}`;
      const mailtoUrl = `mailto:shevchenko.dima2005@mail.ru?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      
      // Открываем почтовый клиент
      window.location.href = mailtoUrl;
      
      // Показываем сообщение об успешной отправке
      setTimeout(() => {
        alert(`Спасибо за сообщение, ${data.name}! Почтовый клиент откроется для отправки сообщения.`);
        e.target.reset();
      }, 500);
      
    } catch (error) {
      alert('Ошибка при отправке. Пожалуйста, напишите напрямую: shevchenko.dima2005@mail.ru');
    } finally {
      // Возвращаем кнопку в исходное состояние
      setTimeout(() => {
        submitButton.textContent = originalText;
        submitButton.disabled = false;
      }, 1000);
    }
  };

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="modern-resume">
      <MatrixBg />
      
      {/* Navigation */}
      <nav className={`floating-nav ${navVisible ? 'nav-visible' : 'nav-hidden'}`}>
        <div className="nav-container">
          <div className="nav-logo" onClick={() => scrollToSection('hero')}>
            <span className="logo-symbol">{'{ DS }'}</span>
          </div>
          <div className="nav-menu">
            <button onClick={() => scrollToSection('about')} className="nav-item">О себе</button>
            <button onClick={() => scrollToSection('skills')} className="nav-item">Навыки</button>
            <button onClick={() => scrollToSection('projects')} className="nav-item">Проекты</button>
            <button onClick={() => scrollToSection('contact')} className="nav-item">Контакты</button>
          </div>
          <button className="nav-cta" onClick={() => scrollToSection('contact')}>
            Связаться
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">Доступен для работы</div>
            <h1 className="hero-title">
              Привет! Я <span className="gradient-text">{personalInfo.name}</span>
            </h1>
            <h2 className="hero-subtitle">{personalInfo.title}</h2>
            <p className="hero-description">{personalInfo.subtitle}</p>
            <p className="hero-text">{personalInfo.description}</p>
            
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => scrollToSection('projects')}>
                Посмотреть работы
              </button>
              <button className="btn-secondary" onClick={handleDownloadCV}>
                <span>📄</span>
                Скачать CV
              </button>
            </div>


          </div>
          
          <div className="hero-visual">
            <div className="hero-code-display">
              <div className="code-window">
                <div className="code-header">
                  <div className="code-dots">
                    <span className="dot red"></span>
                    <span className="dot yellow"></span>
                    <span className="dot green"></span>
                  </div>
                  <div className="code-title">developer.js</div>
                </div>
                <div className="code-content">
                  <pre>
{`const developer = {
  name: "Дмитрий Шевченко",
  age: 19,
  skills: ["React", "Python", "JS"],
  passion: "coding",
  
  createAmazingThings() {
    return "Готов к новым вызовам!";
  }
};`}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Обо мне</h2>
            <p className="section-subtitle">Узнайте больше о моем пути в разработке</p>
          </div>
          
          <div className="about-content">
            <div className="about-text">
              <div className="about-card">
                <h3>Кто я?</h3>
                <p>
                  Молодой и амбициозный разработчик, который влюблен в создание цифровых решений. 
                  Начал свой путь в программировании в 17 лет и с тех пор постоянно изучаю новые технологии.
                </p>
                <p>
                  Специализируюсь на full-stack разработке, создании современных веб-приложений 
                  и работе с передовыми технологиями искусственного интеллекта.
                </p>
              </div>
            </div>
            
            <div className="about-info">
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-icon">👤</span>
                  <div>
                    <div className="info-label">Возраст</div>
                    <div className="info-value">{personalInfo.age}</div>
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-icon">📍</span>
                  <div>
                    <div className="info-label">Локация</div>
                    <div className="info-value">{personalInfo.location}</div>
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-icon">🎓</span>
                  <div>
                    <div className="info-label">Образование</div>
                    <div className="info-value">МФЮА, 2025</div>
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-icon">💼</span>
                  <div>
                    <div className="info-label">Статус</div>
                    <div className="info-value">Ищу работу</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Технические навыки</h2>
            <p className="section-subtitle">Технологии, с которыми я работаю</p>
          </div>
          
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div 
                key={skill.name} 
                className="skill-card"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="skill-header">
                  <div 
                    className="skill-icon" 
                    style={{backgroundColor: skill.color}}
                  >
                    {skill.name.charAt(0)}
                  </div>
                  <div>
                    <div className="skill-name">{skill.name}</div>
                    <div className="skill-category">{skill.category}</div>
                  </div>
                  <div className="skill-level">{skill.level}%</div>
                </div>
                <div className="skill-progress">
                  <div 
                    className="skill-bar"
                    style={{
                      width: `${skill.level}%`,
                      backgroundColor: skill.color,
                      animationDelay: `${index * 0.1 + 0.5}s`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Мои проекты</h2>
            <p className="section-subtitle">Работы, которыми я горжусь</p>
          </div>
          
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="project-card"
                style={{animationDelay: `${index * 0.2}s`}}
              >
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  <div className="project-overlay">
                    <div className={`project-status status-${project.status.toLowerCase()}`}>
                      {project.status}
                    </div>
                  </div>
                </div>
                
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  
                  <div className="project-tech">
                    {project.tech.map((tech) => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  
                  <div className="project-actions">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-btn primary">
                      Посмотреть код
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Свяжитесь со мной</h2>
            <p className="section-subtitle">Готов обсудить новые возможности</p>
          </div>
          
          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-card">
                <span className="contact-icon">📧</span>
                <div>
                  <div className="contact-label">Email</div>
                  <a href={`mailto:${personalInfo.email}`} className="contact-value">
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              
              <div className="contact-card">
                <span className="contact-icon">📱</span>
                <div>
                  <div className="contact-label">Телефон</div>
                  <a href={`tel:${personalInfo.phone}`} className="contact-value">
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
              
              <div className="contact-card">
                <span className="contact-icon">🌐</span>
                <div>
                  <div className="contact-label">GitHub</div>
                  <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="contact-value">
                    NoierBB
                  </a>
                </div>
              </div>
            </div>
            
            <div className="contact-form">
              <form onSubmit={handleContactSubmit} className="form">
                <div className="form-group">
                  <input 
                    type="text" 
                    name="name" 
                    placeholder="Ваше имя" 
                    required 
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <input 
                    type="email" 
                    name="email" 
                    placeholder="Ваш email" 
                    required 
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <textarea 
                    name="message" 
                    placeholder="Ваше сообщение" 
                    rows="5" 
                    required 
                    className="form-input"
                  />
                </div>
                <button type="submit" className="form-submit">
                  Отправить сообщение
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-content">
            <div className="footer-text">
              <p>&copy; 2024 Дмитрий Шевченко. Создано с ❤️ и кодом.</p>
            </div>
            <div className="footer-links">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={`mailto:${personalInfo.email}`}>Email</a>
              <a href={`tel:${personalInfo.phone}`}>Телефон</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ModernResume;