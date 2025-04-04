import React from "react";
import "./Intro.css";
import jui from "./assets/html-5_5968267.png";
import jui1 from "./assets/css_919826.png";
import jui2 from "./assets/jslogo.png";
import jui3 from "./assets/bootstrlogo.jpeg";
import frame from "./assets/react.png";
import git from "./assets/git.png";
import car1 from "./assets/backend-logo.jpeg";
import car2 from "./assets/Best_Backend_Languages_.webp";
import car3 from "./assets/mern.png"; // Ensure this file exists

const Intro = () => {
  return (
    <div className="container">
      <div className="introp">
        <h3>Frontend Web Development</h3>
        <p>
          Frontend web development, often referred to as client-side
          development, involves creating the visual and interactive aspects of
          a website that users interact with directly. It is a critical part of
          web development focused on designing and building the user interface
          (UI) and ensuring a seamless user experience (UX). JavaScript is used
          to create responsive features such as form validations, interactive
          maps, animations, and complex web applications.
        </p>
      </div>

      <div className="introp">
        <div className="row ra">
          <div className="col-lg-2 col-md-4 col-sm-6 text-center">
            <h3>HTML</h3>
            <img src={jui} alt="HTML Logo" className="img-fluid" />
          </div>
          <div className="col-lg-2 col-md-4 col-sm-6 text-center">
            <h3>CSS</h3>
            <img src={jui1} alt="CSS Logo" className="img-fluid" />
          </div>
          <div className="col-lg-2 col-md-4 col-sm-6 text-center">
            <h3>JavaScript</h3>
            <img src={jui2} alt="JavaScript Logo" className="img-fluid" />
          </div>
          <div className="col-lg-2 col-md-4 col-sm-6 text-center">
            <h3>Bootstrap</h3>
            <img src={jui3} alt="Bootstrap Logo" className="img-fluid" />
          </div>
          <div className="col-lg-2 col-md-4 col-sm-6 text-center">
            <h3>Frameworks</h3>
            <img src={frame} alt="React Framework Logo" className="img-fluid" />
          </div>
          <div className="col-lg-2 col-md-4 col-sm-6 text-center">
            <h3>GIT</h3>
            <img src={git} alt="Git Logo" className="img-fluid" />
          </div>
        </div>
      </div>

      <p className="re">
        The key technologies and skills involved in frontend web development
        include HTML, CSS, JavaScript, and various frameworks. These tools
        enable developers to build dynamic, responsive, and user-friendly
        websites, ensuring consistency across different devices and screen
        sizes.
      </p>

      <div className="container">
        <div className="first">
          <div id="carouselId" className="carousel slide" data-bs-ride="carousel">
            <ol className="carousel-indicators">
              <li
                data-bs-target="#carouselId"
                data-bs-slide-to="0"
                className="active"
                aria-current="true"
                aria-label="First slide"
              ></li>
              <li
                data-bs-target="#carouselId"
                data-bs-slide-to="1"
                aria-label="Second slide"
              ></li>
              <li
                data-bs-target="#carouselId"
                data-bs-slide-to="2"
                aria-label="Third slide"
              ></li>
            </ol>
            <div className="carousel-inner" role="listbox">
              <div className="carousel-item active">
                <img src={car1} className="w-100 d-block" alt="Backend Tools" />
                <div className="carousel-caption d-none d-md-block">
                  <h3>Backend Tools</h3>
                  <p>Overview of essential backend tools.</p>
                </div>
              </div>
              <div className="carousel-item">
                <img src={car2} className="w-100 d-block" alt="Backend Languages" />
                <div className="carousel-caption d-none d-md-block">
                  <h3>Backend Languages</h3>
                  <p>The best programming languages for backend development.</p>
                </div>
              </div>
              <div className="carousel-item">
                <img
                  src={car3}
                  className="w-100 d-block"
                  alt="Backend Frameworks"
                />
                <div className="carousel-caption d-none d-md-block">
                  <h3>Backend Frameworks</h3>
                  <p>Popular frameworks used in backend development.</p>
                </div>
              </div>
            </div>
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carouselId"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselId"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Intro;
