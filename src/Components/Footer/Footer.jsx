import React from 'react'
import './Footer.css'
import { FaFacebookF, FaPinterestP ,FaLinkedinIn,FaInstagram } from "react-icons/fa";
import { FaPaperPlane } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6"

const Footer = () => {
  return (
    <footer>
       <div className="wrapper">
         <div className='flex between border-btn p-block-2 gap-4'>
            <h2>Let's <span className='green-text'> Connect</span> There</h2>
            <a href="#" className='btn'>Hire Me Now</a>
         </div> <hr/>
         <div className='p-block-7 flex flex-start gap-4'>
            <div className="footer-wrapper">
                <a href="#" className="logo">
                <span>A</span> Amit
               </a>
               <p className='mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo, ratione. Aperiam neque vel rerum ad, temporibus accusamus mollitia recusandae autem aliquam beatae quidem aspernatur illum fugit ipsa repellendus ducimus soluta.</p>
                <div className='flex gap-1 '>
                                           <a href="#" className='icon-container green-inverse'><FaFacebookF /></a>
                                           <a href="#" className='icon-container green-inverse'> <FaXTwitter/></a>
                                           <a href="#" className='icon-container green-inverse'><FaPinterestP /></a>
                                           <a href="#" className='icon-container green-inverse'><FaInstagram /></a>
                                           <a href="#" className='icon-container green-inverse'><FaLinkedinIn /></a>                       
                                       </div>
            </div>
            <ul className="footer-wrapper"> 
                <li>
                    <h6>Navigation</h6>
                </li>
                <li className='mt-2'>
                    <a href="#" className="link">Home</a>
                </li>
                 <li className='mt-2'>
                    <a href="/service" className="link">Services</a>
                </li>
                 <li className='mt-2'>
                    <a href="/about" className="link">About Me</a>
                </li>
                 <li className='mt-2'>
                    <a href="/projects" className="link">Projects</a>
                </li>
                 <li className='mt-2'>
                    <a href="/contact" className="link">Contact Me</a>
                </li>
            </ul>
             <ul className="footer-wrapper">
                <li>
                    <h6>Contact</h6>
                </li>
                <li className='mt-2'>
                    <a href="#" className="link"> +91 8368625716</a>
                </li>
                 <li className='mt-2'>
                    <a href="#" className="link">https://github.com/AmitInTech</a>
                </li>
                 <li className='mt-2'>
                    <a href="#" className="link">Kumarsinghthakur328@gmail.com</a>
                </li>
                 <li className='mt-2'>
                    <a href="#" className="link">60/5 Devi Lal Colony,<br/>Gurgaon</a>
                </li>
                
            </ul>
            <div className='footer-wrapper'>
                <h6>Get the latest Information</h6>
                <div className='footer-input mt-2 flex stretch'>
                    <input type="email" autoComplete='off' aria-placeholder='Email Here' className='email-field' />
                    <button className='input-btn'><FaPaperPlane /></button>
                </div>
            </div>
         </div>
       </div>
       <div className='copyright'>
           <div className="wrapper flex between ">
             <p> Copyright &copy; Amit Kumar. All Rights Reserved</p>
            <p>User Terms & Condition | Privacy Policy </p>
           </div>
        </div>
    </footer>
  )
}

export default Footer
