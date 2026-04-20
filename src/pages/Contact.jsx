import React from 'react'
import { useNavigate } from 'react-router'

const Contact = () => {

  const navigate = useNavigate()

  const handleGoToHomepage = () => {
      navigate("/")
  }
  return (
    <div>
      <h2>Contact page</h2>
      <button onClick={handleGoToHomepage}>GO to Homepage</button>
    </div>
  )
}

export default Contact
