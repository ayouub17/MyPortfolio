import { useLanguage } from '../context/LanguageContext'
import './Skills.css'

const Skills = () => {
  const { t } = useLanguage()

  const skillCategories = [
    {
      title: t.skills.categories.backend,
      skills: ['Java', 'Spring Boot', 'Hibernate', 'Node.js', 'Express', 'Python'],
    },
    {
      title: t.skills.categories.frontend,
      skills: ['JavaScript', 'React', 'Next.js', 'TypeScript', 'HTML5/CSS3', 'angular'],
    },
    {
      title: t.skills.categories.database,
      skills: ['PostgreSQL', 'MySQL', 'Oracle', 'SQLite'],
    },
    {
      title: t.skills.categories.dataAi,
      skills: ['Python', 'Pandas', 'Scikit-learn', 'NumPy', 'Streamlit'],
    },
    {
      title: t.skills.categories.devops,
      skills: ['Docker', 'Git', 'GitHub Actions', 'Linux', 'CI/CD'],
    },
    {
      title: t.skills.categories.dataEng,
      skills: ['SQL', 'ETL / ELT', 'Data Warehousing', 'Data Pipelines', 'Big Data'],
    },
  ]

  return (
    <section id="competences" className="section section-alt skills">
      <div className="container">
        <div className="section-header">
          <div>
            <h2>{t.skills.title}</h2>
            <p>{t.skills.subtitle}</p>
          </div>
          <a href="#" className="section-link">
            {t.skills.seeAll} <span>→</span>
          </a>
        </div>

        <div className="skills__grid">
          {skillCategories.map((category, index) => (
            <div 
              key={category.title} 
              className="skills__card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="skills__card-title">{category.title}</h3>
              <div className="skills__tags">
                {category.skills.slice(0, 5).map(skill => (
                  <span key={skill} className="tag">{skill}</span>
                ))}
                {category.skills.length > 5 && (
                  <span className="skills__more">+{category.skills.length - 5}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
