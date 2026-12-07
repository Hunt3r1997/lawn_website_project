// src/components/About.js
import React from 'react';
import aboutBackgroundImage from '../images/about_background.JPG';

function About() {
  return (
    <div className="split-page">
      <div className="split-container">
        {/* Left Side: Image */}
        <div className="split-media">
          <img
            src={aboutBackgroundImage}
            alt="About Us"
            style={{
              width: '100%',
              maxWidth: '400px',
              height: 'auto',
              borderRadius: '8px',
              boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
            }}
          />
        </div>

        {/* Right Side: Your Story */}
        <div className="split-text">
          <h1>My Story</h1>
          <p>
            Hi, I’m Hunter, the heart and hustle behind Amped Up Lawn Care. I launched this venture with a dual mission: to shrink my carbon footprint and sharpen my skills in business and software development. What started as a passion for sustainability turned into my first big project—building this website from scratch while studying at Southern Nazarene University, where I have since graduated. Armed with electric mowers and a drive to make a difference, I’m reducing CO2 emissions one lawn at a time. Along the way, my interest in business software development and data analytics has grown, and I use it to dig into the numbers behind my CO2 emissions and see the real insight in every mow. This isn’t just about making money—it’s about growing, innovating, and leaving the planet a little greener than I found it.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
