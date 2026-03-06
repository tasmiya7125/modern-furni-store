import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <>
      {/* Styles */}
      <style>{`
        :root {
          --vulps-red: #B84433;
          --vulps-dark: #333333;
          --text-gray: #555555;
        }

        body { font-family: 'Poppins', sans-serif; }

        .about-header {
          background: var(--vulps-dark);
          color: white;
          padding: 40px 0;
          margin-bottom: 60px;
        }

        .about-header h1 {
          font-size: 32px;
          padding-left: 9%;
        }

        .container {
          max-width: 1140px;
          margin: auto;
          padding: 0 20px;
        }

        .section {
          display: flex;
          align-items: center;
          gap: 30px;
          padding: 50px 0;
        }

        .section.reverse {
          flex-direction: row-reverse;
        }

        .content {
          flex: 1;
        }

        .image-side {
          flex: 1;
          text-align: center;
        }

        .image-side img {
          width: 100%;
          max-width: 500px;
          border-radius: 15px 150px 15px 150px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.15);
        }

        .label {
          font-weight: 700;
          margin-bottom: 6px;
        }

        h2 {
          font-size: 28px;
          margin-bottom: 12px;
        }

        p {
          color: var(--text-gray);
          font-size: 15px;
          line-height: 1.6;
          margin-bottom: 25px;
        }

        .btn-vulps {
          background: var(--vulps-red);
          color: white;
          padding: 10px 25px;
          text-decoration: none;
          border-radius: 5px;
          display: inline-block;
        }

        @media (max-width: 768px) {
          .section {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>

      {/* Page Header */}
      <header className="about-header">
        <h1>About Us</h1>
      </header>

      {/* Sections */}
      <div className="container">
        <section className="section" data-aos="fade-up">
          <div className="content">
            <p className="label">About Furnova</p>
            <h2>
              Innovative Furniture for<strong> Modern Life</strong>
            </h2>
            <p>
              Furnova blends smart design with modern innovation
              to create furniture that elevates everyday living.<br />

              Innovation-Focused<br />

              At Furnova, innovation meets furniture—designed for 
              the way the world lives today.
              Furnova reimagines furniture through innovation, 
              functionality, and timeless design.
            </p>
            <Link to="/" className="btn-vulps">
              Back to Home
            </Link>
          </div>

          <div className="image-side">
            <img
              src="https://cdn.shopify.com/s/files/1/0683/7338/1440/files/Living-and-dining_1_1_1100x_37ba253f-5f15-4840-bc84-a70d84709e35.jpg?v=1722403018"
              alt="Furnova"
            />
          </div>
        </section>

        <section className="section reverse" data-aos="fade-up">
          <div className="content">
            <h2>Premium & Purpose-Driven</h2>
            <p>
              Furnova designs future-ready furniture where quality craftsmanship meets innovation.
              Driven by design, powered by innovation—Furnova shapes modern living.<br />
              
              Lifestyle & Comfort<br />
              
              Furnova creates thoughtfully designed furniture that transforms spaces into experiences.
              Designed for comfort. Built with innovation. Crafted by Furnova.
            </p>
          </div>

          <div className="image-side">
            <img
              src="https://xclusiveinteriors.in/assets/img/portfolio/mahesh-narkhedkar/Mahesh-narkhedkar-thumbnail.jpg"
              alt="Premium & Purpose-Driven"
            />
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
