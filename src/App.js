

import './App.css';
import React from 'react';
import SESHEADER from './SESHEADER.JS';
function App() {
  return (
  
    <div>
      <header>
        <h1 id='h1c'>Welcome To S.S Engeering Services</h1>
        <img id='imgc' src={require("./SES_DET.jpeg")}></img>
         <p id='aboutc' className="aboutc">We work based cutosmer requirment we all are using technology<br/>
          but sometimes we will some issue while using machine all elctronic gadgets are more <br/>
          expensove we can't bare again,So one solution for all machina repairs 
         </p>
      </header>
      <div className="data_conatiner">
      <div className="row">
  <div className="column">
   
    <img src={require("./SES_M1.jpeg")} alt="Snow" ></img> 
  </div>
  <div className="column">
    <img src={require("./SES_M2.jpeg")} alt="Forest" ></img>
  </div>
  <div className="column">
    <img src={require("./SES_M3.jpeg")} alt="Mountains"></img>
  </div>
</div>
      <div className='aboutc'>
        <h1>Let's Chat:</h1>
        <h3 className="top-name">Available Hours:  </h3>
            <p>Eeery Day 10Am to 10 PM  </p>
      
        <h3>Address: </h3>
          <p>H.NO 5-13, Ananadapuram Village ,SundarayyaPeta GramaPanchayathi
            Kannurapalem Post,Kasimakota Mandal,Anakapalli District -531031
          </p>
       
        <title>
        Contact Info:
        <p>Phone:9059855729 <br/>
          Email:s.sengineeringservices24@gmail.com.
        </p>
         </title>
      </div>
      </div>
    </div>
  );
}

export default App;
