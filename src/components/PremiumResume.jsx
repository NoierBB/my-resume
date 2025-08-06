import { useState, useEffect } from 'react';
import MatrixCard from './MatrixCard';

const PremiumResume = () => {
  const [activeSection, setActiveSection] = useState('home');

  // Функции для кнопок
  const handleHireMe = () => {
    setActiveSection('contact');
    // Плавная прокрутка к секции контактов
    setTimeout(() => {
      const contactSection = document.querySelector('.contact-section');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleViewProjects = () => {
    setActiveSection('projects');
  };

  const handleDownloadCV = () => {
    // Создаем временную ссылку для скачивания CV
    const cvData = `
ДМИТРИЙ ШЕВЧЕНКО - FULL-STACK DEVELOPER
======================================

КОНТАКТЫ:
Email: shevchenko.dima2005@mail.ru
Телефон: +7 (977) 775-704
GitHub: https://github.com/NoierBB
Местоположение: Реутов, Московская область

НАВЫКИ:
Frontend: React (85%), JavaScript (87%), HTML5 (95%), CSS3 (90%)
Backend: Python (92%), Django (80%), Golang (75%), SQL (85%)
Tools: Git (80%), Linux (82%), C++ (70%), C# (72%)

ПРОЕКТЫ:
1. E-Commerce Platform - React, Node.js, MongoDB
2. AI Dashboard - Python, TensorFlow, React
3. Mobile Banking App - React Native, Firebase

ОБРАЗОВАНИЕ:
Московский финансово-юридический университет (МФЮА)
Специальность: Программирование в информационных системах
Год окончания: 2025
    `;
    
    const blob = new Blob([cvData], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Dmitry_Shevchenko_CV.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const handleProjectDemo = (demoUrl) => {
    window.open(demoUrl, '_blank');
  };

  const handleProjectGithub = (githubUrl) => {
    window.open(githubUrl, '_blank');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message')
    };
    
    // Имитация отправки формы
    alert(`Спасибо за сообщение, ${data.name}! Я свяжусь с вами в ближайшее время.`);
    e.target.reset();
  };

  // Данные из резюме
  const personalInfo = {
    name: 'Дмитрий Шевченко',
    title: 'Full-Stack Developer',
    subtitle: 'Инженер-программист',
    age: '19 лет',
    birthDate: '28 мая 2005',
    phone: '+7 (977) 775-704',
    email: 'shevchenko.dima2005@mail.ru',
    location: 'Реутов, Московская область',
    citizenship: 'Россия',
    github: 'https://github.com/NoierBB',
    description: 'Молодой и амбициозный разработчик с страстью к современным технологиям. Специализируюсь на создании веб-приложений и программных решений.'
  };

  const skills = {
    frontend: [
      { name: 'React', level: 85, category: 'Frontend' },
      { name: 'JavaScript', level: 87, category: 'Frontend' },
      { name: 'HTML5', level: 95, category: 'Frontend' },
      { name: 'CSS3', level: 90, category: 'Frontend' }
    ],
    backend: [
      { name: 'Python', level: 92, category: 'Backend' },
      { name: 'Django', level: 80, category: 'Backend' },
      { name: 'Golang', level: 75, category: 'Backend' },
      { name: 'SQL', level: 85, category: 'Backend' }
    ],
    tools: [
      { name: 'Git', level: 80, category: 'Tools' },
      { name: 'Linux', level: 82, category: 'Tools' },
      { name: 'C++', level: 70, category: 'Tools' },
      { name: 'C#', level: 72, category: 'Tools' }
    ]
  };

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Современная платформа электронной коммерции с React, Node.js и современным дизайном.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      status: 'Completed',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop',
      demo: 'https://example.com/demo1',
      github: 'https://github.com/NoierBB/ecommerce'
    },
    {
      title: 'AI Dashboard',
      description: 'Интеллектуальная панель управления с машинным обучением и аналитикой данных.',
      tech: ['Python', 'TensorFlow', 'React', 'D3.js'],
      status: 'In Progress',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
      demo: 'https://example.com/demo2',
      github: 'https://github.com/NoierBB/ai-dashboard'
    },
    {
      title: 'Mobile Banking App',
      description: 'Безопасное мобильное приложение для банковских операций с современным UX.',
      tech: ['React Native', 'Firebase', 'Blockchain'],
      status: 'Planning',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop',
      demo: 'https://example.com/demo3',
      github: 'https://github.com/NoierBB/banking-app'
    }
  ];

  const education = {
    degree: 'Среднее специальное',
    institution: 'МФЮА',
    fullName: 'Московский финансово-юридический университет',
    specialization: 'Программирование в информационных системах',
    year: '2025',
    location: 'Москва'
  };

  return (
    <div className="premium-resume">
      {/* Header Navigation */}
      <header className="premium-header">
        <div className="header-content">
          <div className="logo" onClick={() => setActiveSection('home')}>
            <div className="logo-icon">
              <span className="logo-bracket">&lt;</span>
              <span className="logo-name">DS</span>
              <span className="logo-bracket">/&gt;</span>
            </div>
            <span className="logo-text">Dev.Portfolio</span>
          </div>
          
          <nav className="premium-nav">
            {[
              { key: 'home', label: 'Home' },
              { key: 'about', label: 'About' },
              { key: 'skills', label: 'Skills' },
              { key: 'projects', label: 'Projects' },
              { key: 'contact', label: 'Contact' }
            ].map((item) => (
              <button
                key={item.key}
                className={`nav-item ${activeSection === item.key ? 'active' : ''}`}
                onClick={() => setActiveSection(item.key)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button className="cta-button" onClick={handleHireMe}>
            <span className="btn-glow">Hire me</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="premium-main">
        {/* Home Section */}
        {activeSection === 'home' && (
          <section className="hero-section">
            <div className="hero-content">
              <div className="hero-text">
                <div className="hero-badge">Available for work</div>
                <h1 className="hero-title">
                  {personalInfo.name}
                  <span className="title-accent">.</span>
                </h1>
                <h2 className="hero-subtitle">{personalInfo.title}</h2>
                <p className="hero-description">{personalInfo.description}</p>
                
                <div className="hero-actions">
                  <button className="primary-btn neon-btn" onClick={handleViewProjects}>
                    <span className="btn-glow">View Projects</span>
                  </button>
                  <button className="secondary-btn neon-btn-outline" onClick={handleDownloadCV}>
                    <span className="btn-icon">↓</span>
                    <span className="btn-glow">Download CV</span>
                  </button>
                </div>
              </div>
              
              <div className="hero-visual">
                <MatrixCard />
              </div>
            </div>
          </section>
        )}

        {/* About Section */}
        {activeSection === 'about' && (
          <section className="about-section">
            <div className="section-header">
              <h2 className="section-title">About Me</h2>
              <p className="section-subtitle">Get to know me better</p>
            </div>
            
            <div className="about-grid">
              <div className="about-info">
                <div className="info-card">
                  <h3>Personal Information</h3>
                  <div className="info-list">
                    <div className="info-item">
                      <span className="info-label">Age</span>
                      <span className="info-value">{personalInfo.age}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Location</span>
                      <span className="info-value">{personalInfo.location}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Email</span>
                      <span className="info-value">{personalInfo.email}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Phone</span>
                      <span className="info-value">{personalInfo.phone}</span>
                    </div>
                  </div>
                </div>
                
                <div className="education-card">
                  <h3>Education</h3>
                  <div className="education-content">
                    <div className="education-degree">{education.degree}</div>
                    <div className="education-institution">{education.institution}</div>
                    <div className="education-specialization">{education.specialization}</div>
                    <div className="education-year">{education.year}</div>
                  </div>
                </div>
              </div>
              
              <div className="about-visual">
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-number">2+</div>
                    <div className="stat-label">Years Learning</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">20+</div>
                    <div className="stat-label">Technologies</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">5+</div>
                    <div className="stat-label">Projects</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">100%</div>
                    <div className="stat-label">Dedication</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Skills Section */}
        {activeSection === 'skills' && (
          <section className="skills-section">
            <div className="section-header">
              <h2 className="section-title">Technical Skills</h2>
              <p className="section-subtitle">Technologies I work with</p>
            </div>
            
            <div className="skills-categories">
              <div className="skill-category">
                <h3 className="category-title">Frontend Development</h3>
                <div className="skills-grid">
                  {skills.frontend.map((skill) => (
                    <div key={skill.name} className="skill-item">
                      <div className="skill-header">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-level">{skill.level}%</span>
                      </div>
                      <div className="skill-bar">
                        <div 
                          className="skill-progress" 
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="skill-category">
                <h3 className="category-title">Backend Development</h3>
                <div className="skills-grid">
                  {skills.backend.map((skill) => (
                    <div key={skill.name} className="skill-item">
                      <div className="skill-header">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-level">{skill.level}%</span>
                      </div>
                      <div className="skill-bar">
                        <div 
                          className="skill-progress" 
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="skill-category">
                <h3 className="category-title">Tools & Technologies</h3>
                <div className="skills-grid">
                  {skills.tools.map((skill) => (
                    <div key={skill.name} className="skill-item">
                      <div className="skill-header">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-level">{skill.level}%</span>
                      </div>
                      <div className="skill-bar">
                        <div 
                          className="skill-progress" 
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Projects Section */}
        {activeSection === 'projects' && (
          <section className="projects-section">
            <div className="section-header">
              <h2 className="section-title">Featured Projects</h2>
              <p className="section-subtitle">Some of my recent work</p>
            </div>
            
            <div className="projects-grid">
              {projects.map((project, index) => (
                <div key={index} className="project-card neon-card">
                  <div className="project-image">
                    <img src={project.image} alt={project.title} loading="lazy" />
                    <div className="project-overlay">
                      <div className="project-status">{project.status}</div>
                    </div>
                  </div>
                  
                  <div className="project-content">
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    
                    <div className="project-tech">
                      {project.tech.map((tech) => (
                        <span key={tech} className="tech-tag neon-tag">{tech}</span>
                      ))}
                    </div>
                    
                    <div className="project-actions">
                      <button 
                        className="project-btn neon-btn-small" 
                        onClick={() => handleProjectDemo(project.demo)}
                      >
                        <span className="btn-glow">Live Demo</span>
                      </button>
                      <button 
                        className="project-btn secondary neon-btn-outline-small" 
                        onClick={() => handleProjectGithub(project.github)}
                      >
                        <span className="btn-glow">GitHub</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Contact Section */}
        {activeSection === 'contact' && (
          <section className="contact-section">
            <div className="section-header">
              <h2 className="section-title">Get In Touch</h2>
              <p className="section-subtitle">Let's work together</p>
            </div>
            
            <div className="contact-content">
              <div className="contact-info">
                <div className="contact-card">
                  <div className="contact-icon">📧</div>
                  <div className="contact-details">
                    <h4>Email</h4>
                    <p>{personalInfo.email}</p>
                  </div>
                </div>
                
                <div className="contact-card">
                  <div className="contact-icon">📱</div>
                  <div className="contact-details">
                    <h4>Phone</h4>
                    <p>{personalInfo.phone}</p>
                  </div>
                </div>
                
                <div className="contact-card">
                  <div className="contact-icon">📍</div>
                  <div className="contact-details">
                    <h4>Location</h4>
                    <p>{personalInfo.location}</p>
                  </div>
                </div>
                
                <div className="contact-card">
                  <div className="contact-icon">💼</div>
                  <div className="contact-details">
                    <h4>GitHub</h4>
                    <p>github.com/NoierBB</p>
                  </div>
                </div>
              </div>
              
              <div className="contact-form">
                <form className="premium-form neon-form" onSubmit={handleFormSubmit}>
                  <div className="form-group">
                    <label>Name</label>
                    <input 
                      type="text" 
                      name="name"
                      placeholder="Your name" 
                      required 
                      className="neon-input"
                    />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input 
                      type="email" 
                      name="email"
                      placeholder="Your email" 
                      required 
                      className="neon-input"
                    />
                  </div>
                  <div className="form-group">
                    <label>Message</label>
                    <textarea 
                      name="message"
                      placeholder="Your message" 
                      rows="4" 
                      required
                      className="neon-input"
                    ></textarea>
                  </div>
                  <button type="submit" className="form-submit neon-btn">
                    <span className="btn-glow">Send Message</span>
                  </button>
                </form>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default PremiumResume;