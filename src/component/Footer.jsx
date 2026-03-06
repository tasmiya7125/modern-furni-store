import React from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";

const Footer = () => {
  return (
    <>
      {/* FOOTER STYLES */}
      <style>{`
        .footer {
          width: 100%;
          background: #15184b;
          color: white;
          padding: 30px 60px;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-top: 80px;
        }

        .footer-left p {
          margin: 5px 0;
          font-size: 14px;
        }

        .footer-right {
          text-align: right;
        }

        .footer-right p {
          margin: 5px 0;
          font-size: 14px;
        }

        .social-icons {
          margin-top: 10px;
          display: flex;
          gap: 18px;
          justify-content: flex-end;
        }

        .social-icons i {
          font-size: 18px;
          cursor: pointer;
          transition: 0.3s;
        }

        .social-icons i:hover {
          color: #d4d4ff;
        }

        @media (max-width: 768px) {
          .footer {
            flex-direction: column;
            text-align: center;
            gap: 20px;
          }

          .footer-right {
            text-align: center;
          }

          .social-icons {
            justify-content: center;
          }
        }
      `}</style>

      {/* FOOTER HTML */}
      <footer className="footer">
        <div className="footer-left">
          <p>
            Powered by <strong><a href="https://wordlanetech.com/">WordLaneTech</a></strong>
          </p>
          <p>© FURNOVA. All rights are reserved.</p>
        </div>

        <div className="footer-right">
          <p>
            <strong>Email:</strong> info@furnova
          </p>
          <p>
            <strong>Phone:</strong> +91 8405093617
          </p>

          <div className="social-icons">
            <i className="fa-solid fa-envelope"></i>
            <i className="fa-brands fa-whatsapp"></i>
            <i className="fa-brands fa-youtube"></i>
            <i className="fa-brands fa-instagram"></i>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
