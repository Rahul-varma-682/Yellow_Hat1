import './App.css';
import Header from './Components/YellowHat/Header';
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle"

import Footer from './Components/YellowHat/Footer';

import Routing from './Components/YellowHat/Routing';
import { Carousel } from 'bootstrap/dist/js/bootstrap.bundle';


function App() {
  return (
    <div className="App">
      <Header/>
      

   <Routing/>

      <Footer/>
      
    </div>
  );
}

export default App;
