import React from 'react'
import { motion } from 'framer-motion'

const HeroEnhanced = () => {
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

  const floatingShapes = [
    { size: 120, x: '10%', y: '20%', color: 'var(--color-primary-400)', delay: 0 },
    { size: 80, x: '85%', y: '30%', color: 'var(--color-secondary-400)', delay: 2 },
    { size: 160, x: '70%', y: '60%', color: 'var(--color-primary-300)', delay: 4 },
    { size: 100, x: '15%', y: '70%', color: 'var(--color-secondary-300)', delay: 6 }
  ]

  return (
    <motion.section
      className="hero-super"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Animated Background Elements */}
      <div className="hero-background-super">
        <div className="animated-grid-super"></div>
        {floatingShapes.map((shape, index) => (
          <motion.div
            key={index}
            className="floating-shape"
            style={{
              width: shape.size,
              height: shape.size,
              left: shape.x,
              top: shape.y,
              background: shape.color,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 10, 0],
            }}
            transition={{
              duration: 6,
              delay: shape.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
        
        {/* Glow Effects */}
        <div className="glow glow-1"></div>
        <div className="glow glow-2"></div>
      </div>

      <motion.div
        className="hero-content-super"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Announcement Badge */}
        <motion.div variants={itemVariants} className="hero-badge-super">
          <span className="badge-dot"></span>
          <span>ZWIP API v2.0  Now with AI-powered insights</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1 variants={itemVariants} className="hero-headline">
          The future of
          <span className="gradient-text-super"> banking is here</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p variants={itemVariants} className="hero-subtitle-super">
          ZWIP powers the next generation of financial services. From instant global payments 
          to intelligent money management, we provide the infrastructure that helps businesses 
          and individuals thrive in the digital economy.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="hero-actions-super">
          <motion.button
            className="cta-button-super primary"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <span>Get started</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.button>
          <motion.button
            className="cta-button-super secondary"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <span>Watch demo</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
            </svg>
          </motion.button>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div variants={itemVariants} className="hero-trust-super">
          <div className="trust-label">Trusted by forward-thinking companies worldwide</div>
          <div className="trust-metrics">
            <div className="metric">
              <div className="metric-value">$50B+</div>
              <div className="metric-label">Processed</div>
            </div>
            <div className="metric">
              <div className="metric-value">10M+</div>
              <div className="metric-label">Users</div>
            </div>
            <div className="metric">
              <div className="metric-value">150+</div>
              <div className="metric-label">Countries</div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M7 13L12 18L17 13M7 6L12 11L17 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.div>
    </motion.section>
  )
}

export default HeroEnhanced
