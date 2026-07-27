import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const Hero = () => {
  const heroRef = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!heroRef.current) return
      const { clientX, clientY } = e
      const x = (clientX / window.innerWidth - 0.5) * 20
      const y = (clientY / window.innerHeight - 0.5) * 20
      heroRef.current.style.setProperty('--mouse-x', `${x}px`)
      heroRef.current.style.setProperty('--mouse-y', `${y}px`)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.25, 0, 1],
      },
    },
  }

  const statVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.6 + i * 0.1,
        duration: 0.5,
        ease: [0.25, 0.25, 0, 1],
      },
    }),
  }

  return (
    <section id="hero" className="hero-section" ref={heroRef}>
      <div className="hero-bg-gradient" />
      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="hero-badge" variants={itemVariants}>
          Welcome to my portfolio
        </motion.div>

        <motion.h1 className="hero-title" variants={itemVariants}>
          Hi, I'm{' '}
          <span className="gradient-text">Ayman</span>
          <br />
          <span className="hero-subtitle-line">Node.js & React Developer</span>
        </motion.h1>

        <motion.p className="hero-description" variants={itemVariants}>
          I build server-side applications and web experiences with Node.js, Express, and React.
          Passionate about creating clean, efficient APIs and user-focused applications.
        </motion.p>

        <motion.div className="hero-actions" variants={itemVariants}>
          <motion.button
            className="btn btn-primary"
            onClick={scrollToProjects}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View My Work
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>
            </svg>
          </motion.button>
          <motion.button
            className="btn btn-secondary"
            onClick={scrollToContact}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get In Touch
          </motion.button>
        </motion.div>

        <motion.div className="hero-stats" variants={itemVariants}>
          {[
            { num: '5+', label: 'Projects Built' },
            { num: '3', label: 'Node.js APIs' },
            { num: '2', label: 'Web Apps' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={statVariants}
              initial="hidden"
              animate="visible"
              className="stat-item"
            >
              <span className="stat-number">{stat.num}</span>
              <span className="stat-label">{stat.label}</span>
            </motion.div>
          )).reduce((acc, el, i, arr) => {
            acc.push(el)
            if (i < arr.length - 1) {
              acc.push(<div key={`div-${i}`} className="stat-divider" />)
            }
            return acc
          }, [])}
        </motion.div>
      </motion.div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <span>Scroll</span>
        <div className="scroll-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>
          </svg>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
