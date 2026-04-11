import React from 'react'
import AboutImage from "../../assets/heroImage.png"
import "./AboutMe.css" 
import CV from "../../assets/Amit Resume.pdf"


const AboutMe = () => {
  return (
    <section>
        <div className=' flex gap-5 wrapper p-block-9 border-btm'>
            <div className="about-image">
                <img src={AboutImage}/>
            </div>
            <div className="about-content">
                <span className='sub-text overlay-text' datatype='About Me'>About Me</span>
                <h2>Who Is <span className='green-text'>Amit</span></h2>
                <p className='para'>
                     I am a passionate Frontend Developer with a strong interest in building modern and responsive web applications. 
  I have experience working with HTML, CSS, JavaScript, and React to create clean and user-friendly interfaces. 
  As a fresher, I am continuously learning and improving my skills to deliver better solutions.<br/>
  HTML| CSS |JavaScript | React | Git  | Core Java | Tailwind CSS  | Bootstrap  | JQuery
                 </p>
                <div className='flex gap-2 m-block-3'>
                    <div>
                        <h6>2+</h6>
                        <p> Major Projects</p>                     
                     </div>
                    <div>
                        <h6>10+</h6>
                        <p>Mini Projects</p>
                    </div>
                    <div>
                        <h6>0</h6>
                        <p> Work Experience</p>
                    </div>
                </div>
                 <a href={CV} download="My CV" className='btn '>Download CV </a>
            </div>
        </div>
    </section>
  )
}

export default AboutMe
