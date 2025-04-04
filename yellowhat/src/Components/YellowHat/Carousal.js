import React from 'react'
import './Carousal.css';
import logo from "./assets/css.jpg"
import logo2 from "./assets/html.jpg"
import logo3 from "./assets/bootstrap.png"
const Carousal = () => {
  return (
    <div className="container vut">
<div id="carouselExampleCaptions" class="carousel slide">
  <div className="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={logo2} className="d-block w-100" alt="..."/>
      <div className="carousel-caption d-none d-md-block">
        <h5>Html </h5>
        <p>The standard language used to create and structure web pages and web applications.</p>
      </div>
    </div>
    <div className="carousel-item">
      <img src={logo} className="d-block w-100" alt="..."/>
      <div class="carousel-caption d-none d-md-block">
        <h5>Css</h5>
        <p>A stylesheet language used to describe the presentation and layout of a document written in HTML or XML.</p>
      </div>
    </div>
    <div className="carousel-item">
      <img src={logo3} className="d-block w-100" alt="..."/>
      <div className="carousel-caption d-none d-md-block">
        <h5>Bootstrap</h5>
        <p>A popular open-source front-end framework for developing responsive and mobile-first websites using HTML, CSS, and JavaScript components.</p>
      </div>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
    </div>
  )
}

export default Carousal