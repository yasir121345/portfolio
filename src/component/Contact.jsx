

import styles from "../styles/Contact.module.css";

function Contact() {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nContact number: ${phone}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:yasirkhan1213456@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section className={styles.contact} id="contact">

      <div className={styles.contactheading}>
        <p>GET IN TOUCH</p>
        <h2>Contact <span>Me</span></h2>
        <h4>Let's work together</h4>
      </div>

      <div className={styles.contactcontainer}>
        <p className={styles.contactNote}>
          Submitting opens your email app with the message addressed to me.
        </p>
        <form className={styles.contactForm} onSubmit={handleSubmit}>
          <label>
            Name
            <input type="text" name="name" autoComplete="name" required />
          </label>

          <label>
            Email
            <input type="email" name="email" autoComplete="email" required />
          </label>

          <label>
            Contact number
            <input type="tel" name="phone" autoComplete="tel" required />
          </label>

          <label>
            Message
            <textarea name="message" rows="5" required />
          </label>

          <button type="submit">Send Message</button>
        </form>
      </div>

    </section>
  );
}

export default Contact;
