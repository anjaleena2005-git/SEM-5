import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function About() {
  return (
    <section className="about py-5" id="about">
      <div className="container">
        <h2 className="text-center mb-4" style={{ color: '#1e3c72' }}>About Us</h2>
        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10">
            <p className="text-center" style={{ fontSize: '1.2rem', lineHeight: '1.8', color: '#555555' }}>
              Sujit Enterprises is established in the year 2009-2010. Sujit Enterprises is a fast-growing Painting company.
              We are dedicated to delivering the highest standard of project management. The Company has expertise in
              execution of projects within time schedule with high quality and cost consciousness.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
