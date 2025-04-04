import React from 'react'

import "./Course.css"
import { NavLink } from 'react-router-dom'
const Course = (props) => {
  return (
    <div className="card">
  <img src={props.path} class="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title align-content-center text-center " >{props.title}</h5>
    <NavLink href="#" className="btn btn-primary w-100" to="/Enroll" >Enroll Now</NavLink>
  </div>
</div>
  )
}

export default Course