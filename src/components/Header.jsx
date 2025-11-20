import React from 'react'
import '../App.css'
import img from '../assets/shape-17.png'
import image from '../assets/Card.png'
import spotify from '../assets/Card (1).png'
import zoom from '../assets/Card (2).png'
import amazon from '../assets/Card (3).png'
import abode from '../assets/Card (4).png'
import notion from '../assets/Card (5).png'
import netflix from '../assets/Card (6).png'
import container from '../assets/Container (2).png'
import benefits from '../assets/Benefits Section.png'
import our from '../assets/Our Courses Section.png'
import test from '../assets/Testimonials Section.png'
import pricing from '../assets/Pricing Section.png'
import foot from '../assets/Foot.png'
import the from '../assets/Footer Section.png'

const Header = () => {
  return (
    <div>
        <h3 className='h1'>Free Courses 🌟 Sale Ends Soon, Get It Now </h3>
        <div className='big'> 
            <div className='header'>
                <img src={img} alt="shape" className='img'/>
                <h3 className='abc'>Home</h3>
                <h3 className='abc'>Courses</h3>
                <h3 className='abc'>About us</h3>
                <h3 className='abc'>Pricing</h3>
                <h3 className='abc'>Contact</h3>
            </div>
            <div className='two'>
                <h3 className='b'>Sign Up</h3>
                <button className='btn'>Login</button>
            </div>
        </div>
        <div className='text'>
            <h1 className='orange'>Unlock</h1><h1 className='word'>Your Creative Potential</h1><h2>with Online Design and Development Courses.</h2><h4>Learn from Industry Experts and Enhance Your Skills.</h4>
        </div>
        <div className='buttons'>
            <button className='get'>Explore Courses</button>
            <button className='watch'>View Pricing</button>
        </div>
        <div className='import'>
            <div className='white'> 
                <img src={image} alt="" className='grey'/>
            </div>
            <div className='white'>
                <img src={spotify} alt="" />
            </div>
            <div className='white'>
                <img src={zoom} alt="" />
            </div>
            <div className='white'>
                <img src={amazon} alt="" />
            </div>
            <div className='white'>
                <img src={abode} alt="" />
            </div>
            <div className='white'>
                <img src={notion} alt="" />
            </div>
            <div className='white'>
                <img src={netflix} alt="" />
            </div>
        </div>
        <div className='container'>
            <img src={container} alt="" />
        </div>
        <div className='benefits'>
            <img src={benefits} alt="" />
        </div>
        <div className='Our'>
            <img src={our} alt="" />
        </div>
        <div className='test'>
            <img src={test} alt="" />
        </div>
        <h1 className='pricing'><b>Our Pricing</b></h1>
        <div className='display'>
            <div><h1 className='lorem'>Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem 
                <br/>nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in.</h1></div>
            <div className='one'>
                <button className='active'>Monthly</button>
                <button className='inactive'>Yearly</button>
            </div>
        </div>
        <div className='pricingsection'>
            <img src={pricing} alt="" />
        </div>
        <div className='end'>
            <img src={foot} alt="" />
        </div>
        <div className='the end'>
            <img src={the} alt="" />
        </div>
    </div>
    
    
    
  )
}

export default Header