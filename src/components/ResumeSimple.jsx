import { useState } from 'react';
import GlitchText from './GlitchText';
import { 
  Code2, 
  Database, 
  Server, 
  Globe, 
  GitBranch, 
  Terminal,
  Mail,
  Phone,
  MapPin,
  Calendar,
  User,
  GraduationCap,
  Briefcase,
  Star
} from 'lucide-react';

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
      { name: 'HTML5', icon: Code2, level: 95 },
      { name: 'CSS3', icon: Code2, level: 90 },
      { name: 'SQL', icon: Database, level: 85 },
      { name: 'Frontend', icon: Globe, level: 88 },
      { name: 'Python', icon: Terminal, level: 92 },
      { name: 'Git', icon: GitBranch, level: 80 },
      { name: 'JavaScript', icon: Code2, level: 87 },
      { name: 'Веб-программирование', icon: Globe, level: 89 },
      { name: 'Разработка ПО', icon: Server, level: 85 },
      { name: 'Golang', icon: Terminal, level: 75 },
      { name: 'C++', icon: Code2, level: 70 },
      { name: 'C#', icon: Code2, level: 72 },
      { name: 'UML', icon: Code2, level: 68 },
      { name: 'Numpy', icon: Database, level: 80 },
      { name: 'pandas', icon: Database, level: 78 },
      { name: 'Английский язык', icon: Globe, level: 65 },
      { name: 'Linux', icon: Terminal, level: 82 },
      { name: '1С программирование', icon: Server, level: 75 },
      { name: 'React', icon: Code2, level: 85 },
      { name: 'Django Framework', icon: Server, level: 80 }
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
        {['about', 'skills', 'experience', 'education', 'contact'].map((section) => (
          <button
            key={section}
            className={`nav-btn ${activeSection === section ? 'active' : ''}`}
            onClick={() => setActiveSection(section)}
          >
            {section.charAt(0).toUpperCase() + section.slice(1)}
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
                  <User size={120} className="profile-icon" />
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
                    <Calendar size={16} />
                    {personalInfo.age}, родился {personalInfo.birthDate}
                  </span>
                  <span className="detail-item">
                    <MapPin size={16} />
                    {personalInfo.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="work-preferences">
              <h3 className="section-title">Желаемая должность и зарплата</h3>
              <div className="preferences-grid">
                <div className="preference-item">
                  <Briefcase className="pref-icon" />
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
                    <skill.icon size={32} />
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
                <Briefcase className="exp-icon" />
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
                      {skill.name}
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
                <GraduationCap className="edu-icon" />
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
                  <Globe className="lang-icon" />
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
                <Phone className="contact-icon" />
                <div>
                  <h4>Телефон</h4>
                  <p>{personalInfo.phone}</p>
                </div>
              </div>

              <div className="contact-card holographic">
                <Mail className="contact-icon" />
                <div>
                  <h4>Email</h4>
                  <p>{personalInfo.email}</p>
                </div>
              </div>

              <div className="contact-card holographic">
                <MapPin className="contact-icon" />
                <div>
                  <h4>Местоположение</h4>
                  <p>{personalInfo.location}</p>
                  <p className="relocation-info">{personalInfo.relocation}</p>
                </div>
              </div>

              <div className="contact-card holographic">
                <Star className="contact-icon" />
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