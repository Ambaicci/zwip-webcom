import React from 'react'
import { motion } from 'framer-motion'

const Navbar = () => {
  const logoVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut'
      }
    }
  }

  const menuVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1
      }
    }
  }

  const menuItemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3
      }
    },
    hover: {
      y: -2,
      transition: {
        duration: 0.2
      }
    }
  }

  return (
    <motion.nav 
      className="navbar"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="nav-container">
        <motion.div 
          className="nav-logo"
          variants={logoVariants}
          initial="hidden"
          animate="visible"
        >
          <h2>ZWIP</h2>
        </motion.div>
        <motion.div 
          className="nav-menu"
          variants={menuVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.a href="#features" variants={menuItemVariants} whileHover="hover">Features</motion.a>
          <motion.a href="#solutions" variants={menuItemVariants} whileHover="hover">Solutions</motion.a>
          <motion.a href="#about" variants={menuItemVariants} whileHover="hover">About</motion.a>
          <motion.a href="#contact" variants={menuItemVariants} whileHover="hover">Contact</motion.a>
        </motion.div>
      </div>
    </motion.nav>
  )
}

export default Navbar
