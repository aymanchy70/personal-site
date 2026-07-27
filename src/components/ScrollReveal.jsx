import { motion } from 'framer-motion'

const ScrollReveal = ({ children, className, delay = 0, direction = 'up', distance = 40 }) => {
  const directionMap = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
    none: {},
  }

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        ...directionMap[direction],
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.25, 0.25, 0, 1],
      }}
    >
      {children}
    </motion.div>
  )
}

export const StaggerContainer = ({ children, className, delay = 0 }) => (
  <motion.div
    className={className}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-50px' }}
    variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: 0.08,
          delayChildren: delay,
        },
      },
    }}
  >
    {children}
  </motion.div>
)

export const StaggerItem = ({ children, className, direction = 'up', distance = 30 }) => (
  <motion.div
    className={className}
    variants={{
      hidden: {
        opacity: 0,
        ...(direction === 'up' ? { y: distance } : {}),
        ...(direction === 'down' ? { y: -distance } : {}),
        ...(direction === 'left' ? { x: distance } : {}),
        ...(direction === 'right' ? { x: -distance } : {}),
  },
      visible: {
        opacity: 1,
        x: 0,
        y: 0,
        transition: {
          duration: 0.5,
          ease: [0.25, 0.25, 0, 1],
        },
      },
    }}
    whileHover={{ y: -3, transition: { duration: 0.2 } }}
  >
    {children}
  </motion.div>
)

export default ScrollReveal
