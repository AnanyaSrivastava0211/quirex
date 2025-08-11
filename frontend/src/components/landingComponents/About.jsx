import React from 'react';
import NavBar from './NavBar'
const About = () => {
  
  return (
   
    <section className="py-5">
      <NavBar/> 
      <div className="container">
        <div className="row align-items-center">

          
          <div className="col-md-5 mb-4">
            <div className="mb-3">
              <img src="/img/1.jpg.jpeg" alt="Property" className="img-fluid rounded shadow" />
            </div>
            <div>
              <p><b>3</b> 🛏 Bedrooms</p>
              <p><b>2</b> 🛁 Bathrooms</p>
              <p><b>2</b> 🚗 Car parking</p>
              <p><b>3450</b> 📏 Square Ft</p>
            </div>
          </div>

         
          <div className="col-md-7">
            <h2 className="text-danger fw-bold">About Us</h2>
            <h3 className="fw-bold mb-3">Today Sells Properties</h3>
            <p>
              Houses allow you to display unlimited products and real estate custom listing to capture leads and keep record of all information.
            </p>
            <ul className="list-unstyled">
              <li>👉 Live Music Concerts at Luxaria</li>
              <li>👉 Our Specialized Best Tour Artist for You</li>
              <li>👉 Luxurious Condos at Downtown</li>
              <li>👉 24/7 Customer Support for Buyers</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
