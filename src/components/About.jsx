import { motion } from 'framer-motion'
import ScrollReveal, { StaggerContainer, StaggerItem } from './ScrollReveal'

const About = () => {
  const highlights = [
    { icon: '🟢', title: 'Node.js', description: 'HTTP servers, URL routing, request handling, modular architecture' },
    { icon: '🚂', title: 'Express', description: 'REST APIs, form handling, static file serving, middleware' },
    { icon: '⚛️', title: 'React', description: 'Modern SPA development with Vite, responsive design, animations' },
  ]

  return (
    <section id="about" className="about-section">
      <ScrollReveal>
        <div className="section-header">
          <motion.span
            className="section-tag"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            About Me
          </motion.span>
          <h2 className="section-title">
            Get to <span className="gradient-text">know me</span>
          </h2>
          <p className="section-subtitle">
            A passionate developer who loves turning ideas into reality through code
          </p>
        </div>
      </ScrollReveal>

      <div className="about-content">
        <ScrollReveal direction="left" distance={60}>
          <div className="about-image-wrapper">
            <motion.div
              className="about-image"
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <div className="about-image-placeholder">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
            </motion.div>
            <motion.div
              className="about-experience-badge"
              initial={{ scale: 0, rotate: -10 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}
            >
              <span className="badge-number">5+</span>
              <span className="badge-text">Node.js<br/>Projects</span>
            </motion.div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right" distance={60} delay={0.1}>
          <div className="about-text">
            <motion.h3
              className="about-greeting"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Hello! 👋 I'm Ayman
            </motion.h3>

            <motion.p
              className="about-paragraph"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              I'm a backend-focused developer based in Egypt with strong experience in
              <strong> Node.js</strong> and <strong>Express.js</strong>. I've built multiple
              HTTP servers, API endpoints, and form handling systems — from simple hello-world
              servers to modular routing architectures.
            </motion.p>

            <motion.p
              className="about-paragraph"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              Recently, I've expanded into frontend development with <strong>React</strong>,
              building modern, responsive web applications. I love turning ideas into
              working code and am always exploring new technologies.
            </motion.p>

            <StaggerContainer className="about-highlights" delay={0.5}>
              {highlights.map((item, index) => (
                <StaggerItem key={index} className="highlight-card">
                  <motion.span
                    className="highlight-icon"
                    whileHover={{ scale: 1.3, rotate: [0, -10, 10, -5, 0] }}
                    transition={{ duration: 0.4 }}
                  >
                    {item.icon}
                  </motion.span>
                  <div>
                    <h4 className="highlight-title">{item.title}</h4>
                    <p className="highlight-description">{item.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default About
