import React from 'react'
import { motion } from 'framer-motion'

const SuperHero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.15
      }
    }
  }

  const itemVariants = {
    hidden: { y: 80, opacity: 0 },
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
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        delay: 1,
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.05,
      y: -2,
      transition: {
        duration: 0.3
      }
    },
    tap: {
      scale: 0.98
    }
  }

  const floatingElements = [
    { size: 120, x: '5%', y: '15%', color: 'var(--color-primary-400)', delay: 0 },
    { size: 80, x: '90%', y: '25%', color: 'var(--color-secondary-400)', delay: 1.5 },
    { size: 160, x: '75%', y: '65%', color: 'var(--color-primary-300)', delay: 3 },
    { size: 100, x: '10%', y: '75%', color: 'var(--color-secondary-300)', delay: 4.5 },
    { size: 140, x: '60%', y: '20%', color: 'var(--color-primary-500)', delay: 6 },
    { size: 90, x: '25%', y: '55%', color: 'var(--color-secondary-500)', delay: 7.5 }
  ]

  const particleElements = Array.from({ length: 15 }, (_, i) => ({
    size: Math.random() * 6 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 5,
    duration: Math.random() * 3 + 2
  }))

  const handleTryDemo = () => {
    window.open('https://zwip-web-final.vercel.app', '_blank', 'noopener,noreferrer')
  }

  return (
    <motion.section
      className="super-hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
    >
      {/* Animated Background */}
      <div className="hero-bg-overlay"></div>
      
      {/* Floating Orbs */}
      <div className="floating-orbs">
        {floatingElements.map((orb, index) => (
          <motion.div
            key={index}
            className="floating-orb"
            style={{
              width: orb.size,
              height: orb.size,
              left: orb.x,
              top: orb.y,
              background: orb.color,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 20, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 8,
              delay: orb.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Animated Particles */}
      <div className="particles">
        {particleElements.map((particle, index) => (
          <motion.div
            key={index}
            className="particle"
            style={{
              width: particle.size,
              height: particle.size,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              background: index % 3 === 0 ? 'var(--color-primary-400)' : 
                         index % 3 === 1 ? 'var(--color-secondary-400)' : 'var(--color-primary-300)'
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <motion.div
        className="super-hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="hero-badge-super">
          <span className="pulse-dot"></span>
          <span> ZWIP API v2.0  AI-Powered Banking</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1 variants={itemVariants} className="super-headline">
          The Future of
          <span className="gradient-multi"> Financial Technology</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p variants={itemVariants} className="super-subtitle">
          Join millions who trust ZWIP for instant payments, intelligent banking, 
          and revolutionary financial infrastructure that powers the digital economy.
        </motion.p>

        {/* Stats */}
        <motion.div variants={itemVariants} className="hero-stats">
          <div className="stat">
            <div className="stat-number">$50B+</div>
            <div className="stat-label">Processed</div>
          </div>
          <div className="stat">
            <div className="stat-number">10M+</div>
            <div className="stat-label">Users</div>
          </div>
          <div className="stat">
            <div className="stat-number">99.9%</div>
            <div className="stat-label">Uptime</div>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="super-actions">
          <motion.button
            className="super-btn primary"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <span>Start Building</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.button>
          <motion.button
            className="super-btn secondary"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={handleTryDemo}
          >
            <span>Try Demo</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M10 7L16 12L10 17V7Z" fill="currentColor"/>
            </svg>
          </motion.button>
        </motion.div>

        {/* Trust Bar */}
        <motion.div variants={itemVariants} className="trust-bar">
          <span>Trusted by industry leaders</span>
          <div className="trust-companies">
            <div className="company">TechCorp</div>
            <div className="company">GlobalBank</div>
            <div className="company">StartupXYZ</div>
            <div className="company">EnterpriseCo</div>
            <div className="company">FinTech Inc</div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        className="scroll-indicator-super"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <path d="M7 13L12 18L17 13M7 6L12 11L17 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.div>
    </motion.section>
  )
}

export default SuperHero
