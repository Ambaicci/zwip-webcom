import React from 'react'
import { motion } from 'framer-motion'

const Solutions = () => {
  const solutions = [
    {
      title: "For Individuals",
      description: "Personal banking reimagined with smart wallets, instant transfers, and global access."
    },
    {
      title: "For Businesses", 
      description: "Streamlined financial operations with automated payments, payroll, and treasury management."
    },
    {
      title: "For Organizations",
      description: "Enterprise-grade solutions with custom integration and dedicated support."
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.15
      }
    }
  }

  const itemVariants = {
    hidden: { 
      x: -30, 
      opacity: 0,
      scale: 0.95
    },
    visible: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    hover: {
      x: 10,
      transition: {
        duration: 0.2
      }
    }
  }

  const titleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <section className="solutions" id="solutions">
      <div className="container">
        <motion.h2
          variants={titleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Built for Everyone
        </motion.h2>
        <motion.p 
          className="section-subtitle"
          variants={titleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          ZWIP empowers individuals, businesses, and organizations worldwide
        </motion.p>
        
        <motion.div 
          className="solutions-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {solutions.map((solution, index) => (
            <motion.div 
              key={index} 
              className="solution-item"
              variants={itemVariants}
              whileHover="hover"
            >
              <h3>{solution.title}</h3>
              <p>{solution.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Solutions
