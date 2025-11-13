import React from 'react'
import './header.css';
import { NavLink } from 'react-router-dom';
const Header = () => {
  return (
    <header className="container-fluid ">
      <nav className="navbar navbar-expand-lg ">
  <div className="container-fluid ">
    <NavLink className="navbar-brand nav-link active"  id="rat" href="#"to="/Welcome">Yellow Hat</NavLink>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <NavLink className="nav-link active" aria-current="page" href="#" to="/">Home</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" href="#" to="/Courses">Courses</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" href="#" to="/Tutorials">Tutorials</NavLink>
        </li>
        <li className="nav-item">
          <NavLink  className="nav-link" href="#" to="/Faculty" >Faculty</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" href="#" to="/Contact" >Contact Us</NavLink>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
           Help
          </a>
          <ul className="dropdown-menu" id='we' aria-labelledby="navbarDropdown">
            <li><a className="dropdown-item" href="#">Action</a></li>
            <li><a className="dropdown-item" href="#">Another action</a></li>
            <li><hr className="dropdown-divider"/></li>
            <li><a className="dropdown-item" href="#">Something else here</a></li>
          </ul>
        </li>
        
      </ul>
      <form className="d-flex">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn bg-white " type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
    </header>
  )
}

export default Header