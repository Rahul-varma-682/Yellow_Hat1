import React from 'react'
import logo1 from "./assets/css.jpg"
import logo from "./assets/html.jpg"

import "./Main.css"
const Main = () => {
  return (
    <div className="container ka">
        <div className="full">

        <div className="row">
            
<div className='col-lg-6 tuut'>
   <div className='hq'> <h1>Html </h1></div>

<p>HTML (HyperText Markup Language) is the foundational language used to create
     and structure content on the web. It consists of a series of elements 
     represented by tags, which define various types of content such as headings, 
     paragraphs, links, images, and other multimedia. HTML tags are used to 
     organize and format this content, providing a semantic structure that can be
      interpreted by web browsers. </p>
      
<a className="btn btn-danger"> 
Know More</a>
</div>
<div className='col-lg-6'>
<img className='log' src={logo}/>
</div>
            </div>
            
 <div className="row chui">
            
<div className='col-lg-6'>
<img className='log' src={logo1}  />
</div>
<div className='col-lg-6'>

<h1>CSS</h1>
<p>CSS (Cascading Style Sheets) is a stylesheet language used to control 
    the presentation and layout of web pages written in HTML or XML. It
     allows developers to separate the content of a web page from its 
     visual design, enabling more flexibility and maintainability. 
     CSS provides a range of properties to style elements, including 
     setting colors, fonts, spacing, positioning, and animations. 
     It uses a cascading mechanism to determine the precedence of style 
     rules, making it possible to create complex and responsive designs
      that adapt to different devices and screen sizes. CSS is essential 
      for enhancing the user experience and visual appeal of web pages.
</p>
<a className="btn btn-danger"> 
Know More</a>
</div>
            </div>
            
        </div>
    </div>
  )
}

export default Main