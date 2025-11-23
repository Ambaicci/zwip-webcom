import React from 'react'
import { motion } from 'framer-motion'

const SolutionsEnhanced = () => {
  const solutions = [
    {
      icon: (
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none">
          <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: "For Individuals",
      description: "Personal banking reimagined with smart wallets, instant transfers, and global access. Enjoy fee-free transactions and AI-powered financial insights.",
      gradient: "linear-gradient(135deg, var(--color-primary-500), var(--color-secondary-500))",
      features: ["Smart Wallets", "Instant Transfers", "Global Access", "AI Insights"]
    },
    {
      icon: (
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none">
          <path d="M3 9L12 2L21 9V22H3V9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 22V12H15V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: "For Businesses", 
      description: "Streamlined financial operations with automated payments, payroll, and treasury management. Scale your business with enterprise-grade tools.",
      gradient: "linear-gradient(135deg, var(--color-secondary-500), var(--color-primary-600))",
      features: ["Automated Payments", "Payroll Management", "Treasury Tools", "Scale Solutions"]
    },
    {
      icon: (
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none">
          <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: "For Organizations",
      description: "Enterprise-grade solutions with custom integration, dedicated support, and advanced security. Transform your financial infrastructure.",
      gradient: "linear-gradient(135deg, var(--color-primary-600), var(--color-secondary-600))",
      features: ["Custom Integration", "Dedicated Support", "Advanced Security", "Infrastructure"]
    }
  ]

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

  const cardVariants = {
    hidden: {
      y: 80,
      opacity: 0,
      scale: 0.9
    },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    },
    hover: {
      y: -20,
      scale: 1.02,
      transition: {
        duration: 0.3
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
        delay: 0.4
      }
    },
    hover: {
      rotate: 360,
      scale: 1.1,
      transition: {
        duration: 0.6
      }
    }
  }

  const featureVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4
      }
    }
  }

  return (
    <section className="solutions-enhanced" id="solutions">
      <div className="container">
        <motion.div
          className="solutions-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Built for Everyone
          </motion.h2>
          <motion.p
            className="section-subtitle-solutions"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            ZWIP empowers individuals, businesses, and organizations worldwide with tailored financial solutions
          </motion.p>
        </motion.div>

        <motion.div
          className="solutions-grid-enhanced"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              className="solution-card-enhanced"
              variants={cardVariants}
              whileHover="hover"
              style={{ '--card-gradient': solution.gradient }}
            >
              <div className="solution-card-bg"></div>
              <div className="solution-card-content">
                <motion.div
                  className="solution-icon-wrapper"
                  variants={iconVariants}
                >
                  <div className="solution-icon-bg"></div>
                  {solution.icon}
                </motion.div>
                
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>
                
                <motion.div 
                  className="solution-features"
                  variants={containerVariants}
                >
                  {solution.features.map((feature, featureIndex) => (
                    <motion.span
                      key={featureIndex}
                      className="solution-feature"
                      variants={featureVariants}
                    >
                      {feature}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
              
              <div className="solution-glow"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default SolutionsEnhanced
