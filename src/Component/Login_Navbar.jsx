import React from 'react'
import { Button, Menu } from '@mui/material'
import {MenuItem} from '@mui/material';
import "../Css/Login_Navbar.css"
import Car from "../assets/car.png"
import LoginIcon from '@mui/icons-material/Login';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { Link } from 'react-router';
import { useSelector } from 'react-redux';





function Login_Navbar() {
    const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const isLogin=useSelector((store)=>store.Authentication.isLogin);
  console.log(isLogin);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <div className='navbar'>
    <img src={Car}></img>
    <ul className='info'>
     <li id='Page'><Link to={"/Anasayfa"}>AnaSayfa</Link></li>
    <li>
      <button 
        onClick={handleClick}
      
      >
        Bilgilerim
        <ArrowDropDownIcon/>
      </button>
    </li>
    
      <Menu  
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        <MenuItem sx={{color:"black"}}
       onClick={handleClose} 
          
        ><Link style={{textDecoration:"none",color:"black"}} to="/Address_info">Adres Bilgilerim</Link></MenuItem>
        <MenuItem sx={{color:"black"}}

       onClick={handleClose}><Link style={{textDecoration:"none",color:"black"}} to="/Account_info">Hesap Bilgilerim</Link></MenuItem>
      </Menu>
      
     <li><button><Link style={{textDecoration:"none",color:"white"}} to="/satilan-araclarim">Satışlarım</Link></button></li>
     <li><button><Link style={{textDecoration:"none",color:"white"}} to="/ilanlarım">İlanlarım</Link></button></li>

    </ul>
  
   {!isLogin ?  <div className='button-group'>
    <Button id='navbar-button' endIcon={<LoginIcon/>}  variant="outlined" sx={{
        color:"white",
        borderColor:"black",
        borderWidth: "2px",
         fontWeight:"bold",
        
    }}><Link to={"/Record"}>Kayıt Ol</Link></Button>
    <Button  id='login' endIcon={<PersonAddAlt1Icon/>}  variant="outlined" sx={{
        color:"white",
        borderColor:"black",
        borderWidth: "2px",
        fontWeight:"bold",

        
    }}><Link to={"/Login"}>Giriş Yap</Link></Button>
     </div>:null}
     
      
    </div>
  )
}

export default Login_Navbar
