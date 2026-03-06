
import "@fortawesome/fontawesome-free/css/all.min.css";

const Contact = () => {
  return (
    <>
      

      <style>{`
        * {
          box-sizing: border-box;
          font-family: "Poppins", sans-serif;
        }

        body {
          background: #f4f8ff;
        }

        .contact-page {
          padding: 60px 20px;
          display: flex;
          justify-content: center;
        }

        .contact-card {
          width: 100%;
          max-width: 1200px;
          background: #eaf2ff;
          border-radius: 18px;
          padding: 40px;
          display: flex;
          gap: 50px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.15);
        }

        /* LEFT */
        .contact-left {
          width: 35%;
        }

        .contact-left h3 {
          margin-bottom: 10px;
          font-size: 20px;
        }

        .contact-left p {
          color: #666;
          font-size: 14px;
          margin-bottom: 25px;
        }

        .info-box {
          background: #d7e6ff;
          padding: 18px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 18px;
        }

        .info-icon {
          width: 46px;
          height: 46px;
          background: #0b1c4d;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
        }

        .info-box h4 {
          font-size: 14px;
          margin-bottom: 3px;
        }

        .info-box p {
          font-size: 14px;
          font-weight: 500;
        }

        /* RIGHT */
        .contact-right {
          width: 65%;
        }

        .row {
          display: flex;
          gap: 20px;
          margin-bottom: 18px;
        }

        .field {
          width: 100%;
          display: flex;
          flex-direction: column;
        }

        label {
          font-size: 13px;
          font-weight: 500;
          margin-bottom: 6px;
        }

        input,
        textarea {
          padding: 14px;
          border-radius: 10px;
          border: 1px solid #cfdcff;
          background: #f6faff;
          font-size: 14px;
          outline: none;
        }

        textarea {
          height: 120px;
          resize: none;
        }

        .send-btn {
          margin-top: 25px;
          background: #0b1c4d;
          color: white;
          border: none;
          padding: 14px 34px;
          border-radius: 40px;
          font-size: 15px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          float: right;
        }

        .send-btn:hover {
          background: #132b6b;
        }

        /* FOOTER */
        .contact-footer {
          margin-top: 80px;
          background: #1f1b4d;
          color: white;
          padding: 30px 60px;
          display: flex;
          justify-content: space-between;
        }

        .contact-footer p {
          font-size: 14px;
          margin: 4px 0;
        }

        .footer-icons {
          display: flex;
          gap: 15px;
          margin-top: 10px;
        }

        .footer-icons i {
          cursor: pointer;
          font-size: 16px;
        }

        @media (max-width: 900px) {
          .contact-card {
            flex-direction: column;
          }
          .contact-left,
          .contact-right {
            width: 100%;
          }
          .send-btn {
            float: none;
          }
        }
      `}</style>

      {/* CONTACT CARD */}
      <div className="contact-page">
        <div className="contact-card">
          {/* LEFT */}
          <div className="contact-left">
  <h3>Contact Information</h3>
  <p>
    Reach out directly via email or visit our office. <br />
    We'll get you soon.
  </p>

  {/* Email */}
  <div className="info-box">
    <div className="info-icon">
      <i className="fa-solid fa-envelope"></i>
    </div>
    <div>
      <h4>Email</h4>
      <p>info@furnova</p>
    </div>
  </div>

  {/* Address */}
  <div className="info-box">
    <div className="info-icon">
      <i className="fa-solid fa-location-dot"></i>
    </div>
    <div>
      <h4>Address</h4>
      <p>Mira Road, Mumbai maharastra - 401107</p>
    </div>
  </div>

  {/* Phone */}
  <div className="info-box">
    <div className="info-icon">
      <i className="fa-solid fa-phone"></i>
    </div>
    <div>
      <h4>Phone</h4>
      <p>+91 8405093617</p>
    </div>
  </div>
</div>

          {/* RIGHT */}
          <div className="contact-right">
            <div className="row">
              <div className="field">
                <label>Full Name</label>
                <input placeholder="Customer Name" />
              </div>
              <div className="field">
                <label>Email Address</label>
                <input placeholder="abc@gmail.com" />
              </div>
            </div>

            <div className="row">
              <div className="field">
                <label>Phone (Optional)</label>
                <input placeholder="+91 0000000000" />
              </div>
              <div className="field">
                <label>Subject</label>
                <input placeholder="How can we help?" />
              </div>
            </div>

            <div className="field">
              <label>Message</label>
              <textarea placeholder="Tell us more about your inquiry..." />
            </div>

            <button className="send-btn">
              Send Message <i className="fa-solid fa-paper-plane"></i>
            </button>
          </div>
        </div>
      </div>

     
    </>
  );
};

export default Contact;
