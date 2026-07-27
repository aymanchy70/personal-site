import { useState } from 'react'
import { motion } from 'framer-motion'
import ScrollReveal, { StaggerContainer, StaggerItem } from './ScrollReveal'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', message: '' })
    }, 3000)
  }

  const socialLinks = [
    { name: 'GitHub', url: '#', icon: '💻' },
    { name: 'LinkedIn', url: '#', icon: '💼' },
    { name: 'Twitter', url: '#', icon: '🐦' },
    { name: 'Email', url: '#', icon: '📧' },
  ]

  const formFields = [
    { name: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
    { name: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
    { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Tell me about your project...' },
  ]

  return (
    <section id="contact" className="contact-section">
      <ScrollReveal>
        <div className="section-header">
          <span className="section-tag">Contact</span>
          <h2 className="section-title">Let's <span className="gradient-text">connect</span></h2>
          <p className="section-subtitle">
            Have a project in mind? Let's work together to make it happen
          </p>
        </div>
      </ScrollReveal>

      <div className="contact-content">
        <ScrollReveal direction="left" distance={50}>
          <div className="contact-info">
            <motion.h3
              className="contact-info-title"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Get in touch
            </motion.h3>
            <motion.p
              className="contact-info-text"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              I'm always open to new opportunities, collaborations, and interesting
              projects. Feel free to reach out!
            </motion.p>

            <motion.div
              className="contact-details"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
              }}
            >
              {[
                { icon: '📍', label: 'Location', value: 'Egypt' },
                { icon: '📧', label: 'Email', value: 'hello@ayman.dev' },
                { icon: '📱', label: 'Phone', value: '+20 100 000 0000' },
              ].map((detail, i) => (
                <motion.div
                  key={i}
                  className="contact-detail"
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: { opacity: 1, x: 0 },
                  }}
                >
                  <motion.span
                    className="detail-icon"
                    whileHover={{ scale: 1.2, rotate: [0, -5, 5, 0] }}
                  >
                    {detail.icon}
                  </motion.span>
                  <div>
                    <span className="detail-label">{detail.label}</span>
                    <span className="detail-value">{detail.value}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              className="contact-social"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <span className="social-label">Follow me</span>
              <div className="social-links">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.url}
                    className="social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    title={link.name}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    whileHover={{
                      y: -5,
                      scale: 1.1,
                      boxShadow: '0 8px 25px var(--shadow-color)',
                    }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {link.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right" distance={50} delay={0.1}>
          <form className="contact-form" onSubmit={handleSubmit}>
            <StaggerContainer delay={0.2}>
              {formFields.map((field) => (
                <StaggerItem key={field.name} className="form-group">
                  <label htmlFor={field.name} className="form-label">
                    {field.label}
                  </label>
                  {field.type === 'textarea' ? (
                    <motion.textarea
                      id={field.name}
                      name={field.name}
                      className="form-textarea"
                      placeholder={field.placeholder}
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      whileFocus={{ scale: 1.01, boxShadow: '0 0 0 4px var(--accent-bg)' }}
                    />
                  ) : (
                    <motion.input
                      type={field.type}
                      id={field.name}
                      name={field.name}
                      className="form-input"
                      placeholder={field.placeholder}
                      value={formData[field.name]}
                      onChange={handleChange}
                      required
                      whileFocus={{ scale: 1.01, boxShadow: '0 0 0 4px var(--accent-bg)' }}
                    />
                  )}
                </StaggerItem>
              ))}

              <StaggerItem className="form-group">
                <motion.button
                  type="submit"
                  className="btn btn-primary btn-full"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  animate={submitted ? { scale: [1, 1.05, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  {submitted ? (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                    >
                      Message Sent! ✓
                    </motion.span>
                  ) : (
                    <>
                      Send Message
                      <motion.svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        animate={{ x: [0, 3, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
                      >
                        <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                      </motion.svg>
                    </>
                  )}
                </motion.button>
              </StaggerItem>
            </StaggerContainer>
          </form>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default Contact
