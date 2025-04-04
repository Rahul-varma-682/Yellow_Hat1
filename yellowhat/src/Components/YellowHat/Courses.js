import React from 'react'
import Course from './Course'
import log from "./assets/html.jpg"
import quit from "./assets/css.jpg"
import rat from "./assets/js.jpg"
import van from "./assets/bootstrap.png"
import "./Courses.css"
import bob from "./assets/nodejs.jpg"
import mern from "./assets/mern.png"
import mongo from "./assets/mongodb.png"
import ruby from "./assets/ruby.jpg"
const Courses = () => {
  return (
    <div className="container">
        
        <div className="rai">
        <div>
        <h1 >  Courses </h1>
        </div>

<div> 

  <div className="er">
  <h1> Frontend Development</h1>
  <p> Frontend web development, often referred to as client-side development,
    involves creating the visual and interactive aspects of a website that 
    users interact with directly. It is a critical part of web development 
    focused on designing and building the user interface (UI) and ensuring 
    a seamless user experience (UX). The key technologies and skills 
    involved in frontend web development.
    A powerful scripting language that enables dynamic interactions 
        and functionality on web pages. JavaScript is used to create
         responsive features such as form validations, interactive maps, 
         animations, and complex web applications  The practice of building 
         web pages that adapt to different devices and screen sizes,
          ensuring a consistent.</p>
  </div>
 
   </div>
        </div>

       <div className="row">
<div className="rq col-6 col-md-6 col-lg-4 col-xl-3 ">
<Course title="HTML " path ={log}/>

</div>
<div className="rq col-6 col-md-6 col-lg-4 col-xl-3">
<Course title="CSS" path ={quit}/>

</div>
<div className="rq col-6 col-md-6 col-lg-4 col-xl-3">
<Course title="JavaScript" path ={rat}/>

</div>
<div className="rq col-6 col-md-6 col-lg-4 col-xl-3">
<Course title="Bootstrap" path ={van}/>

</div>


</div>

<div className="container">
        
        
<div className="hu">
        <h1> Backend Development </h1>

<p> Backend development is the process 
  of programming and coding that happens behind the user 
  interface of a website or application, and it's a crucial 
  part of software development. Backend developers are
   responsible for creating and maintaining the server-side
    components of web applications.Back-end development is 
    the behind-the-scenes magic that makes websites and apps
     work. It's the code that powers the database, server, 
     and application—basically, everything that happens 
     on the server side.</p>
        </div>



       <div className="row">
<div className="rq col-6 col-md-6 col-lg-4 col-xl-3">
<Course title="CSS" path ={mern}/>

</div>
<div className="rq col-6 col-md-6 col-lg-4 col-xl-3">
<Course title="Node Js" path ={bob}/>

</div>
<div className="rq col-6 col-md-6 col-lg-4 col-xl-3">
<Course title="Mongo DB" path ={mongo}/>

</div>
<div className="rq col-6 col-md-6 col-lg-4 col-xl-3">
<Course title="CSS" path ={ruby}/>

</div>


</div>
</div>
</div>


  )
}

export default Courses