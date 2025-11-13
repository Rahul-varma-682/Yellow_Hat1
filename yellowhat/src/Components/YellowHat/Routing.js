import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Courses from './Courses'
import Intro from './Intro'
import Main from './Main'
import Faculty from './Faculty'
import Enroll from './Enroll'
import Contact from './Contact'
import Welcome from './Welcome'
const Routing = () => {
  return (
    <Routes>


<Route path='/' element={<Intro/>}/>
    <Route path='/Welcome' element={<Welcome/>}/> 
    <Route path='/Courses' element={<Courses/>}/> 
    <Route path='/Tutorials' element={<Main/>}/> 
    <Route path='/Faculty' element={ <Faculty />}/> 
    <Route path='/Enroll' element={ <Enroll/>}/>
    <Route path='/Contact' element={ <Contact/>}/>
    </Routes>

  ) 
}

export default Routing