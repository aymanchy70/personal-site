import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ScrollReveal, { StaggerContainer, StaggerItem } from './ScrollReveal'

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all')

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'tools', label: 'Tools' },
  ]

  const skills = [
    { name: 'React', level: 90, icon: '⚛️', category: 'frontend' },
    { name: 'JavaScript', level: 95, icon: '📜', category: 'frontend' },
    { name: 'TypeScript', level: 85, icon: '📘', category: 'frontend' },
    { name: 'HTML & CSS', level: 95, icon: '🌐', category: 'frontend' },
    { name: 'Tailwind CSS', level: 88, icon: '🎨', category: 'frontend' },
    { name: 'Vue.js', level: 75, icon: '💚', category: 'frontend' },
    { name: 'Node.js', level: 88, icon: '🟢', category: 'backend' },
    { name: 'Express', level: 85, icon: '🚂', category: 'backend' },
    { name: 'MongoDB', level: 80, icon: '🍃', category: 'backend' },
    { name: 'PostgreSQL', level: 75, icon: '🐘', category: 'backend' },
    { name: 'REST APIs', level: 90, icon: '🔗', category: 'backend' },
    { name: 'Git', level: 90, icon: '🔀', category: 'tools' },
    { name: 'Docker', level: 70, icon: '🐳', category: 'tools' },
    { name: 'Figma', level: 78, icon: '🖌️', category: 'tools' },
    { name: 'VS Code', level: 92, icon: '💻', category: 'tools' },
  ]

  const filteredSkills = activeCategory === 'all'
    ? skills
    : skills.filter(s => s.category === activeCategory)

  return (
    <section id="skills" className="skills-section">
      <ScrollReveal>
        <div className="section-header">
          <span className="section-tag">Skills</span>
          <h2 className="section-title">My <span className="gradient-text">expertise</span></h2>
          <p className="section-subtitle">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <div className="skills-filter">
          {categories.map(cat => (
            <motion.button
              key={cat.id}
              className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              layout
            >
              {cat.label}
            </motion.button>
          ))}
        </div>
      </ScrollReveal>

      <AnimatePresence mode="wait">
        <StaggerContainer key={activeCategory} className="skills-grid" delay={0.2}>
          {filteredSkills.map((skill, index) => (
            <StaggerItem key={skill.name} className="skill-card">
              <motion.span
                className="skill-icon"
                whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.3 }}
              >
                {skill.icon}
              </motion.span>
              <div className="skill-info">
                <div className="skill-header">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-level">{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <motion.div
                    className="skill-bar-fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1,
                      delay: 0.2 + index * 0.05,
                      ease: [0.25, 0.25, 0, 1],
                    }}
                  />
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </AnimatePresence>
    </section>
  )
}

export default Skills
