import React from 'react'
import { motion } from 'framer-motion'

const Features = () => {
  const features = [
    {
      icon: "",
      title: "ZWIP Wireless",
      description: "Next-generation multi-layer card system that goes beyond payments. Access parking, transit, and more with a single card."
    },
    {
      icon: "",
      title: "ZWIP Express", 
      description: "Instant international remittance and forex exchange. Faster, cheaper, and more reliable than traditional services."
    },
    {
      icon: "",
      title: "Instant Transactions",
      description: "Send, receive, and manage money with unprecedented speed and security across global markets."
    },
    {
      icon: "",
      title: "Advanced Security",
      description: "Military-grade encryption and AI-powered fraud detection to keep your finances secure."
    },
    {
      icon: "",
      title: "Gadget-Free Access",
      description: "Access ZWIP services without devices through our robust infrastructure network."
    },
    {
      icon: "",
      title: "Business Solutions",
      description: "Complete financial toolkit for businesses of all sizes with enterprise-grade features."
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1
      }
    }
  }

  const cardVariants = {
    hidden: { 
      y: 30, 
      opacity: 0,
      scale: 0.9
    },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      y: -10,
      scale: 1.02,
      transition: {
        duration: 0.2
      }
    }
  }

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        delay: 0.2
      }
    },
    hover: {
      rotate: 360,
      transition: {
        duration: 0.6
      }
    }
  }

  return (
    <section id="features" className="features">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          Revolutionary Financial Solutions
        </motion.h2>
        <motion.p 
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Experience the future of banking with ZWIP's cutting-edge technology
        </motion.p>
        
        <motion.div 
          className="features-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index} 
              className="feature-card"
              variants={cardVariants}
              whileHover="hover"
            >
              <motion.div 
                className="feature-icon"
                variants={iconVariants}
              >
                {feature.icon}
              </motion.div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Features
