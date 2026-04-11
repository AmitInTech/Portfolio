import React from 'react'
import './ContactMe.css'
import { FaFacebookF, FaPinterestP ,FaLinkedinIn,FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";



const ContactMe = () => {
  return (
    <section>
            <div className="wrapper p-block-9 border-btn">
                <div className='text-center'>
               <span className="sub-text overlay-text middle" datatype="Contact Me"> CONTACT ME
             </span>
                <h2>Let's Talk for<span className='green-text'> Your<br/> Next Project</span></h2>
               </div>

               <div className='flex gap-5 mt-5 stretch'>
                 <form >
                    <div className='flex gap-2'>
                        <div className='input-container'>
                            <label htmlFor="name">Your Name*</label>
                            <input type="text" name='name' required autoComplete='off' placeholder='Ex.Amit Kumar' className='input-field' />
                        </div>
                        <div className='input-container'>
                            <label htmlFor="email">Email*</label>
                            <input type="email" name='email' required autoComplete='off' placeholder='Example@gmail.com' className='input-field' />
                        </div>
                    </div>
                    <div className='flex gap-2 mt-1'>
                        <div className='input-container'>
                            <label htmlFor="phone">Phone*</label>
                            <input type="number" name='phone' required autoComplete='off' placeholder='Enter Phone number' className='input-field' />
                        </div>
                        <div className='input-container'>
                            <label htmlFor="intrest">I'm intrested in*</label><br/>
                            <select name="intrest" id="interest" defaultValue="select" className='input-field select'>
                            <option value="select">Select</option>
                            <option value="canada">Website Design</option>
                            <option value="uae">UI/UX Design</option>
                            <option value="india">App Design</option>
                            <option value="spain">Spain</option>
                            <option value="africa">Africa</option></select>

                        </div>
                    </div>
                    <div className='flex gap-2 mt-1'>
                        <div className='input-container'>
                            <label htmlFor="range">Budget Range(USD)*</label><br/>
                            <select name="range" id="range" defaultValue="select" className='input-field select'>
                            <option value="select">Select</option>
                            <option value="canada">$100-$500</option>
                            <option value="uae">$500-$1000</option>
                            <option value="india">$1000+</option></select>
                        </div>
                         <div className='input-container'>
                            <label htmlFor="country">Country*</label><br/>
                            <select name="country" id="country" defaultValue="select" className='input-field select'>
                            <option value="select">Select</option>
                            <option value="canada">Canada</option>
                            <option value="uae">UAE</option>s
                            <option value="india">India</option></select>
                        </div>

                    </div>
                    <div className='mt-1'>
                        <label htmlFor="message">Your Message</label><br/>
                        <textarea name="message" id="message" placeholder='Enter Here.....' required className='input-field' rows={6}></textarea>
                    </div>
                    <div>
                         <a href="#" className='btn'>Send Message</a>
                    </div>
                 </form>
                 <div className='info '>
                    <div className='detail gap-4'>
                    <div>
                        <h6>Address</h6>
                        <p>60/5 Devi Lal Colony, <br/>Gurgaon(122001)</p>
                    </div>
                    <div>
                         <h6>Contact</h6>
                        <p>Phone: 8368625716 <br/>
                           Email: kumarsinghthakur328@gmail.com</p>
                    </div>
                    <div>
                         <h6>Time</h6>
                        <p>Monday-Friday: 10.00-08.00 <br/>
                            Saturday-Sunday: 10.00-6.00
                        </p>
                    </div>
                    </div>
                    <div className='bg-header rounded-b'>
                        <h5>Stay Connected </h5>
                        <div className='flex gap-1 mt-3'>
                            <a href="#" className='icon-container black-inverse'><FaFacebookF /></a>
                            <a href="#" className='icon-container black-inverse'> <FaXTwitter/></a>
                            <a href="#" className='icon-container black-inverse'><FaPinterestP /></a>
                            <a href="#" className='icon-container black-inverse'><FaInstagram /></a>
                            <a href="#" className='icon-container black-inverse'><FaLinkedinIn /></a>                       
                        </div>
                    </div>
                 </div>
               </div>
             </div>
    </section>
  )
}

export default ContactMe
