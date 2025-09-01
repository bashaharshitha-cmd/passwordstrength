import React,{useEffect, useState} from 'react'
import './Strength2.css'

function Strenth() {
    const[strength,setStrength]=useState("");
    const[password,setPassword]=useState("");
    const[hidepassword,setHidepaassword]=useState(true);
    const preventvalue=(pwd)=>{
        setPassword(pwd);
    }
    useEffect(()=>{
      if(!password){
      setStrength('');
       }else  if (
      password.length > 8 &&
      /[A-Z]/.test(password) &&
      /[\W]/.test(password)){
          setStrength('strong');
     } else if(password.length>5){
          setStrength('medium');
     }   else {
  setStrength("week");
     }
 },[password]);

const getStrengthColor=()=>{
  if(strength==='strong') return 'green';
  if(strength==='medium') return "orange";
  return "red";


};

  

    
  return (
    <div className="container">
        <h2>PasswordMeter</h2>
        <div className="content">
            <input type={hidepassword?"password":"text"}
            placeholder='enter password'
            onChange={(e)=>preventvalue(e .target.value)}/>
        </div>
        <button
        className="buton"
        onClick={(e)=>{
            e.preventDefault();
            setHidepaassword(!hidepassword)}
        }>
            {hidepassword ? "hide":"show"}
        </button>

        {password && (
        <div className="strength-meter">
          <div
            className="strength-bar"
            style={{
              width:
                strength === 'strong'
                  ? '100%'
                  : strength === 'medium'
                  ? '66%'
                  : '33%',
              backgroundColor: getStrengthColor(),
            }}
            >
            </div>
            </div>
        

    


         )} </div>
  );
};

export default Strenth;