import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ScrollReveal, { StaggerContainer, StaggerItem } from './ScrollReveal'

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all')

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'api', label: 'APIs & Backend' },
    { id: 'web', label: 'Web Apps' },
  ]

  const projects = [
    {
      title: 'Express Form Handler API',
      description: 'A RESTful API built with Express.js that handles form submissions via both GET and POST methods. Features dynamic form parsing using the formidable library and clean routing architecture.',
      tags: ['Node.js', 'Express', 'Formidable', 'REST API'],
      category: 'api',
      image: '🚂',
      color: '#d97706',
      link: '#',
      github: '#',
    },
    {
      title: 'Node.js Request Router',
      description: 'A modular HTTP server framework that parses URL queries and delivers dynamic HTML responses. Demonstrates clean separation of concerns with reusable routing modules.',
      tags: ['Node.js', 'HTTP', 'URL Parsing', 'Modular JS'],
      category: 'api',
      image: '🔗',
      color: '#c2410c',
      link: '#',
      github: '#',
    },
    {
      title: 'HTTP Hello World Server',
      description: 'A lightweight Node.js HTTP server that serves dynamic greeting pages. Features clean request handling, modular exports, and multi-endpoint support.',
      tags: ['Node.js', 'HTTP Server', 'JavaScript'],
      category: 'api',
      image: '🌐',
      color: '#b45309',
      link: '#',
      github: '#',
    },
    {
      title: 'Personal Portfolio Website',
      description: 'A modern, responsive portfolio site built with React and Vite. Features dark/light mode, smooth animations, project showcase with filtering, and a contact form.',
      tags: ['React', 'Vite', 'CSS Animations', 'Responsive'],
      category: 'web',
      image: '🎨',
      color: '#ea580c',
      link: '#',
      github: '#',
    },
    {
      title: 'Static File Server',
      description: 'A lightweight Express.js static file server that serves HTML forms and assets. Demonstrates middleware configuration, static file serving patterns, and clean route organization.',
      tags: ['Express', 'Static Files', 'Middleware', 'Node.js'],
      category: 'web',
      image: '📁',
      color: '#a16207',
      link: '#',
      github: '#',
    },
  ]

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category === activeFilter)

  return (
    <section id="projects" className="projects-section">
      <ScrollReveal>
        <div className="section-header">
          <span className="section-tag">Projects</span>
          <h2 className="section-title">Featured <span className="gradient-text">work</span></h2>
          <p className="section-subtitle">
            Real projects I've built — from Node.js APIs to modern React apps
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <div className="projects-filter">
          {filters.map(filter => (
            <motion.button
              key={filter.id}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              layout
            >
              {filter.label}
            </motion.button>
          ))}
        </div>
      </ScrollReveal>

      <AnimatePresence mode="wait">
        <StaggerContainer
          key={activeFilter}
          className="projects-grid"
          delay={0.2}
        >
          {filteredProjects.map((project, index) => (
            <StaggerItem key={project.title} className="project-card" distance={40}>
              <motion.div
                className="project-image"
                style={{ background: `${project.color}15` }}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
              >
                <motion.span
                  className="project-emoji"
                  whileHover={{ rotate: [0, -10, 10, -5, 0], scale: 1.2 }}
                  transition={{ duration: 0.4 }}
                >
                  {project.image}
                </motion.span>
              </motion.div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <motion.span
                      key={i}
                      className="project-tag"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.05 }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
                <div className="project-links">
                  <motion.a
                    href={project.link}
                    className="project-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, gap: '0.6rem' }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Live Demo
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                  </motion.a>
                  <motion.a
                    href={project.github}
                    className="project-link github"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    Source
                  </motion.a>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </AnimatePresence>
    </section>
  )
}

export default Projects
