import React from 'react'
import HeroImage from "../../assets/heroImage.png"
import "./hero.css"
import CV from "../../assets/Amit Resume.pdf"

const Hero = () => {
  return (
    <section>
        <div className='hero-section flex wrapper gap-4'>
            <div className="hero-content">
                <span className='sub-text'>Hello there!</span>
                <h1>
                    <span className="green-text"> I'm Amit</span>
                    <br/>Frontend Developer | React Enthusiast | Core Java
                </h1>
                <p className='para'>A Frontend Developer fresher
                    Focused on learning React and building real-world projects.</p>
            <div className='flex gap-2'> 
                <a href="#" className='btn'>View My Works </a>
                <a href={CV} download="My CV" className='btn-border-box'>Download CV </a>
            </div>

            </div>
            
            <div className='hero-image'>
                <img src={HeroImage} />
            </div>
        </div>
    </section>
  )
}

export default Hero
