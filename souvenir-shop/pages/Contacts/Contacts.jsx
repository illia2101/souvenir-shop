import { useState } from "react";
import "./Contacts.scss";

function Contacts() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSuccess(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    try {
      const message = {
        ...formData,
        id: Date.now(),
        date: new Date().toISOString(),
      };

      const savedMessages = JSON.parse(
        localStorage.getItem("contactMessages") || "[]",
      );

      if (!Array.isArray(savedMessages)) {
        throw new Error("Invalid saved messages");
      }

      localStorage.setItem(
        "contactMessages",
        JSON.stringify([...savedMessages, message]),
      );

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      setSuccess(true);
    } catch (error) {
      console.error("Could not save contact message:", error);
      setSuccess(false);
      alert("Could not save your message. Please try again.");
    }
  }

  return (
    <section className="contacts">
      <div className="contacts__container">
        <div className="contacts__header">
          <span>GET IN TOUCH</span>
          <h1>Contact Us</h1>
          <p>
            Have a question or need assistance? We would love to hear from you.
          </p>
        </div>

        <div className="contacts__content">
          <div className="contacts__info">
            <h2>Let's talk</h2>
            <p>
              Send us a message using the form. We will be happy to help you.
            </p>

            <div>
              <strong>Email</strong>
              <p>hello@souvenirshop.com</p>
            </div>

            <div>
              <strong>Working hours</strong>
              <p>Monday – Friday: 9:00 – 18:00</p>
            </div>

            <div>
              <strong>Location</strong>
              <p>Kyiv, Ukraine</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <label>
              Your name
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Email
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Subject
              <input
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Message
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                required
              />
            </label>

            {success && (
              <p className="contacts__success">
                Your message has been saved successfully!
              </p>
            )}

            <button type="submit">Send Message</button>
          </form>
        </div>

        <div className="contacts__map-section">
          <h2>Find us in Kyiv</h2>
          <p>Our souvenir shop is based in Kyiv, Ukraine.</p>

          <div className="contacts__map">
            <iframe
              title="Map of Kyiv, Ukraine"
              src="https://www.google.com/maps?q=Kyiv,Ukraine&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contacts;
