import './Contact.css'

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Contact Us</h2>
      <div className="contact-container">
        <div className="contact-info">
          <p><strong>Address:</strong> 201, 2nd Floor, Anandi Residency, Vichumbe Village, Taluka Panvel - 410218</p>
          <p><strong>Phone:</strong> 98333 89826 | 9930879055</p>
          <p><strong>Email:</strong> info@sujitenterprises.com</p>
        </div>
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  )
}

export default Contact
