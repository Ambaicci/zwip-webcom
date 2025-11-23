import React from 'react'
import { motion } from 'framer-motion'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  }

  const buttonVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        delay: 1,
        duration: 0.5,
        ease: 'easeOut'
      }
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.3
      }
    },
    tap: {
      scale: 0.98
    }
  }

  return (
    <motion.section
      className="hero-enhanced"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="hero-background">
        <div className="floating-orb orb-1"></div>
        <div className="floating-orb orb-2"></div>
        <div className="pulse-orb orb-3"></div>
        <div className="animated-grid"></div>
      </div>

      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="hero-badge">
          <span>New</span>
          <span>ZWIP API v2.0 now available</span>
        </motion.div>

        <motion.h1 variants={itemVariants}>
          Financial infrastructure
          <br />
          <span className="gradient-text">for the internet</span>
        </motion.h1>
        
        <motion.p variants={itemVariants} className="hero-subtitle">
          Millions of businesses of all sizesfrom startups to large enterprisesuse 
          ZWIP's software and APIs to accept payments, send payouts, and manage their 
          businesses online.
        </motion.p>

        <motion.div variants={itemVariants} className="hero-actions">
          <motion.button
            className="cta-button primary"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            Start now
          </motion.button>
          <motion.button
            className="cta-button secondary"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            Contact sales
          </motion.button>
        </motion.div>

        <motion.div variants={itemVariants} className="hero-trust">
          <span>Trusted by industry leaders</span>
          <div className="trust-logos">
            <div className="trust-logo">TechCorp</div>
            <div className="trust-logo">GlobalBank</div>
            <div className="trust-logo">StartupXYZ</div>
            <div className="trust-logo">EnterpriseCo</div>
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}

export default Hero
