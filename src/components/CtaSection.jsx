import React from 'react'
import { motion } from 'framer-motion'

const CtaSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const buttonVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: "backOut"
      }
    },
    hover: {
      scale: 1.05,
      y: -2,
      transition: {
        duration: 0.2
      }
    },
    tap: {
      scale: 0.95
    }
  }

  const pulseVariants = {
    pulse: {
      scale: [1, 1.02, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  return (
    <motion.section 
      className="cta-section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="container">
        <motion.div 
          className="cta-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2 variants={itemVariants}>
            Ready to Experience the Future of Finance?
          </motion.h2>
          <motion.p variants={itemVariants}>
            Join millions of users who trust ZWIP for their financial needs
          </motion.p>
          <motion.div 
            className="cta-buttons"
            variants={itemVariants}
          >
            <motion.button 
              className="cta-button primary"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              animate="pulse"
              variants={buttonVariants}
            >
              Get Started Free
            </motion.button>
            <motion.button 
              className="cta-button secondary"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              Contact Sales
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  )
}

export default CtaSection
