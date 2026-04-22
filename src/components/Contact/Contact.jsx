import React from 'react';

const Contact = () => {
  return (
    <section id="contact">
      <h2>Contact Me</h2>

      {/* Email */}
      <p>
        📧 Email: 
        <a href="mailto:shwetasharma44100@gmail.com">
          shwetasharma44100@gmail.com
        </a>
      </p>

      {/* Phone */}
      <p>
        📞 Phone: 
        <a href="tel:+919876543210">
          +91 9876543210
        </a>
      </p>

    </section>
  );
};

export default Contact;