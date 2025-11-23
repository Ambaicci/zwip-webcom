import React from 'react'
import { motion } from 'framer-motion'

const AnimationTest = () => {
  return (
    <div style={{ padding: '50px', textAlign: 'center', background: '#f0f0f0' }}>
      <motion.div
        style={{
          width: '100px',
          height: '100px',
          background: '#10b981',
          borderRadius: '10px',
          margin: '0 auto'
        }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      />
      <p style={{ marginTop: '20px' }}>If you see a green square animate in, Framer Motion is working!</p>
    </div>
  )
}

export default AnimationTest
