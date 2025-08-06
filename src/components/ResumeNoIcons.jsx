import { useState } from 'react';
import GlitchText from './GlitchText';

const Resume = () => {
  const [activeSection, setActiveSection] = useState('about');

  // Данные из резюме
  const personalInfo = {
    name: 'Шевченко Дмитрий Олегович',
    title: 'Инженер-программист',
    age: '19 лет',
    birthDate: '28 мая 2005',
    phone: '+7 (977) 775-704',
    email: 'shevchenko.dima2005@mail.ru',
    location: 'Реутов (Московская область)',
    citizenship: 'Россия, есть разрешение на работу: Россия',
    relocation: 'Не готов к переезду, готов к командировкам'
  };

  const education = {
    degree: 'Среднее специальное',
    institution: 'Московский финансово-юридический университет МФЮА, Москва',
    specialization: 'Программирование в информационных системах, Информационные системы и технологии',
    year: '2025'
  };

  const skills = {
    languages: ['Русский', 'Родной'],
    technical: [
      { name: 'HTML5', icon: '🌐', level: 95 },
      { name: 'CSS3', icon: '🎨', level: 90 },
      { name: 'SQL', icon: '🗄️', level: 85 },
      { name: 'Frontend', icon: '💻', level: 88 },
      { name: 'Python', icon: '🐍', level: 92 },
      { name: 'Git', icon: '📝', level: 80 },
      { name: 'JavaScript', icon: '⚡', level: 87 },
      { name: 'Веб-программирование', icon: '🌍', level: 89 },
      { name: 'Разработка ПО', icon: '⚙️', level: 85 },
      { name: 'Golang', icon: '🔧', level: 75 },
      { name: 'C++', icon: '💾', level: 70 },
      { name: 'C#', icon: '🔨', level: 72 },
      { name: 'UML', icon: '📊', level: 68 },
      { name: 'Numpy', icon: '🔢', level: 80 },
      { name: 'pandas', icon: '📈', level: 78 },
      { name: 'Английский язык', icon: '🗣️', level: 65 },
      { name: 'Linux', icon: '🐧', level: 82 },
      { name: '1С программирование', icon: '💼', level: 75 },
      { name: 'React', icon: '⚛️', level: 85 },
      { name: 'Django Framework', icon: '🐍', level: 80 }
    ]
  };

  const workExperience = {
    position: 'Инженер-программист',
    specializations: [
      'Программист, разработчик',
    ],
    employment: 'полная занятость, частичная занятость',
    schedule: 'полный день, сменный график, гибкий график',
    workTime: 'готов к работе не имеет значения'
  };

  return (
    <div className="resume-container">
      {/* Навигация */}
      <nav className="neon-nav">
        {[
          { key: 'about', label: 'О себе', icon: '👤' },
          { key: 'skills', label: 'Навыки', icon: '🛠️' },
          { key: 'experience', label: 'Опыт', icon: '💼' },
          { key: 'education', label: 'Образование', icon: '🎓' },
          { key: 'contact', label: 'Контакты', icon: '📞' }
        ].map((section) => (
          <button
            key={section.key}
            className={`nav-btn ${activeSection === section.key ? 'active' : ''}`}
            onClick={() => setActiveSection(section.key)}
          >
            <span className="nav-icon">{section.icon}</span>
            {section.label}
          </button>
        ))}
      </nav>

      {/* Основной контент */}
      <main className="main-content">
        {/* Секция "О себе" */}
        {activeSection === 'about' && (
          <section className="section about-section">
            <div className="profile-header">
              <div className="profile-photo">
                <div className="neon-border">
                  <div className="profile-icon">👨‍💻</div>
                </div>
              </div>
              <div className="profile-info">
                <h1 className="neon-title">
                  <GlitchText>{personalInfo.name}</GlitchText>
                </h1>
                <h2 className="neon-subtitle">
                  <GlitchText>{personalInfo.title}</GlitchText>
                </h2>
                <div className="profile-details">
                  <span className="detail-item">
                    <span className="detail-icon">📅</span>
                    {personalInfo.age}, родился {personalInfo.birthDate}
                  </span>
                  <span className="detail-item">
                    <span className="detail-icon">📍</span>
                    {personalInfo.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="work-preferences">
              <h3 className="section-title">Желаемая должность и зарплата</h3>
              <div className="preferences-grid">
                <div className="preference-item">
                  <span className="pref-icon">💼</span>
                  <span>{workExperience.position}</span>
                </div>
                <div className="preference-item">
                  <span className="specializations">
                    Специализации: {workExperience.specializations.join(', ')}
                  </span>
                </div>
                <div className="preference-item">
                  Занятость: {workExperience.employment}
                </div>
                <div className="preference-item">
                  График работы: {workExperience.schedule}
                </div>
                <div className="preference-item">
                  {workExperience.workTime}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Секция навыков */}
        {activeSection === 'skills' && (
          <section className="section skills-section noise-effect">
            <h3 className="section-title">Навыки</h3>
            <div className="skills-grid">
              {skills.technical.map((skill, index) => (
                <div
                  key={skill.name}
                  className="skill-card electric-border thermal-effect"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="skill-icon">
                    <span className="skill-emoji">{skill.icon}</span>
                  </div>
                  <div className="skill-info">
                    <h4>{skill.name}</h4>
                    <div className="skill-progress">
                      <div 
                        className="progress-bar"
                        style={{ 
                          width: `${skill.level}%`,
                          animationDelay: `${index * 0.1}s`
                        }}
                      />
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Секция опыта */}
        {activeSection === 'experience' && (
          <section className="section experience-section">
            <h3 className="section-title">Опыт работы</h3>
            <div className="experience-card">
              <div className="experience-header">
                <span className="exp-icon">💼</span>
                <div>
                  <h4>{workExperience.position}</h4>
                  <p>Ищу первую работу в сфере IT</p>
                </div>
              </div>
              <div className="experience-details">
                <p>Готов применить полученные знания в реальных проектах. 
                   Имею опыт разработки учебных проектов на различных технологиях.</p>
                <div className="experience-skills">
                  {skills.technical.slice(0, 8).map((skill) => (
                    <span key={skill.name} className="skill-tag">
                      {skill.icon} {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Секция образования */}
        {activeSection === 'education' && (
          <section className="section education-section">
            <h3 className="section-title">Образование</h3>
            <div className="education-card">
              <div className="education-header">
                <span className="edu-icon">🎓</span>
                <div>
                  <h4>{education.degree}</h4>
                  <p className="institution">{education.institution}</p>
                </div>
                <span className="year">{education.year}</span>
              </div>
              <div className="education-details">
                <p><strong>Специальность:</strong> {education.specialization}</p>
              </div>
            </div>

            <div className="languages-section">
              <h4 className="subsection-title">Знание языков</h4>
              <div className="languages">
                <div className="language-item">
                  <span className="lang-icon">🗣️</span>
                  <span>Русский — Родной</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Секция контактов */}
        {activeSection === 'contact' && (
          <section className="section contact-section">
            <h3 className="section-title">Контактная информация</h3>
            <div className="contact-grid">
              <div className="contact-card holographic">
                <span className="contact-icon">📞</span>
                <div>
                  <h4>Телефон</h4>
                  <p>{personalInfo.phone}</p>
                </div>
              </div>

              <div className="contact-card holographic">
                <span className="contact-icon">📧</span>
                <div>
                  <h4>Email</h4>
                  <p>{personalInfo.email}</p>
                </div>
              </div>

              <div className="contact-card holographic">
                <span className="contact-icon">📍</span>
                <div>
                  <h4>Местоположение</h4>
                  <p>{personalInfo.location}</p>
                  <p className="relocation-info">{personalInfo.relocation}</p>
                </div>
              </div>

              <div className="contact-card holographic">
                <span className="contact-icon">⭐</span>
                <div>
                  <h4>Гражданство</h4>
                  <p>{personalInfo.citizenship}</p>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default Resume;