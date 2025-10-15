import React from 'react'
import Navbar from '../Component/Navbar'

function ContactUs() {
  return (
    <div>
        <Navbar/>
      <div className="container">
         <section className="bg-danger text-light text-center py-5 mt-5">
        <div className="container">
          <h1 className="fw-bold display-5">Contact Us</h1>
          <p className="lead mt-3">
            Have a question or feedback? We’d love to hear from you!
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row g-5 align-items-center">
            {/* Contact Info */}
            <div className="col-md-5">
              <h2 className="fw-bold text-danger mb-4">Get in Touch</h2>
              <p className="text-secondary mb-3">
                Whether it’s about a reservation, catering, or feedback, our team
                is ready to assist you.
              </p>
              <ul className="list-unstyled">
                <li className="mb-3">
                  <i className="bi bi-geo-alt-fill text-danger me-2"></i>
                  Nala Stop Street, KAarahi, Pakistan
                </li>
                <li className="mb-3">
                  <i className="bi bi-telephone-fill text-danger me-2"></i>
                  +92 321 2371023
                </li>
                <li className="mb-3">
                  <i className="bi bi-envelope-fill text-danger me-2"></i>
                  contact@foodiesheaven.com
                </li>
              </ul>
              <div className="d-flex gap-3 mt-4">
                <a href="#" className="text-danger fs-4">
                  <i className="bi bi-facebook"></i>
                </a>
                <a href="#" className="text-danger fs-4">
                  <i className="bi bi-instagram"></i>
                </a>
                <a href="#" className="text-danger fs-4">
                  <i className="bi bi-twitter-x"></i>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="col-md-7">
              <div className="card border-0 shadow-lg rounded-4 p-4">
                <h4 className="fw-bold text-danger mb-4">Send a Message</h4>
                <form>
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Message</label>
                    <textarea
                      className="form-control"
                      rows="4"
                      placeholder="Write your message here..."
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="btn btn-danger w-100">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Map (optional) */}
      <section className="my-5">
        <div className="">
          <iframe
            title="Our Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.596326507061!2d74.35472117528041!3d31.520369274204984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904e4c57b2b0b%3A0xd524bcbfb2ffbcd1!2sLahore%20Fort!5e0!3m2!1sen!2s!4v1688234567890!5m2!1sen!2s"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>
      </div>
    </div>
  )
}

export default ContactUs
