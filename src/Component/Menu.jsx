import { Button } from '@mui/material'
import React from 'react'
import '../Css/Menu.css'
import "../Css/MenuButton.css"
import ArrowDropDownCircleIcon from '@mui/icons-material/ArrowDropDownCircle';
import MySpeedDial from './MySpeedDial';
import { Link } from 'react-router';


function Menu() {
  
  return (
    <div className='Menu'>
      <h3>CarNova</h3>
      <p>Her sürüşünüz özel, her aracınız değerli.</p>
      <div className='button_design'>
      <Button size="large" color="Warning" variant="contained"><Link to={"/Gallerist"}>Araba Satmak istiyorum .</Link></Button>
      <Button  size="large" color="Warning" variant="contained"><Link to={"/Customer_Login"}>Araba Satın Almak istiyorum .</Link></Button>

      </div>
      <a href='#go_hizmet'>
       <ArrowDropDownCircleIcon id="icon" 
    
      /></a>
     <MySpeedDial/>
    </div>
  )
}

export default Menu
