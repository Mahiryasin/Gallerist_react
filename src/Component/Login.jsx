import React, { useEffect } from 'react';
import "../Css/Login.css";

import { 
  TextField, 
  Input, 
  InputAdornment, 
  IconButton,
  FormControl,
  InputLabel,
  Button,
  Alert,
} from '@mui/material';

import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useFormik } from 'formik';
import { schema } from './Login_Yup';
import CheckIcon from '@mui/icons-material/Check';
import ErrorIcon from '@mui/icons-material/Error';
import { useDispatch, useSelector } from 'react-redux';
import { Authentication, set_error, set_success } from '../Redux-Toolkit/AuthenticationSlice';
import { useNavigate } from 'react-router';
import { Get_All_Address } from '../Redux-Toolkit/All_AddressSlice';




function Login() {

  const Navigate=useNavigate();
  const dispatch=useDispatch();
  const [showPassword, setShowPassword] = React.useState(false);
  const success=useSelector((store)=>{
     return store.Authentication.success;
  });
  
  const error=useSelector((store)=>{
     return store.Authentication.error;
  });
  
  useEffect(()=>{
   if(success || error){
    setTimeout(() => {
      dispatch(set_error());
      dispatch(set_success());
      if(success){
      Navigate("/Anasayfa");
      }
  
    }, 3000);
   }
  },[success,error])
 


  const {values,handleChange,errors,handleSubmit,touched,handleBlur}=useFormik({
     initialValues:{
      username:"",
      password:""
     },
     validationSchema:schema,
     onSubmit:(values,action)=>{
       dispatch(Authentication(values));
       action.resetForm();
       }

  });


  const handleClickShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  return (
    <form className='Login' onSubmit={handleSubmit}>
      <div className='Containers'>
        <div className='sub-login_page'>

          <p>Tekrardan Hoşgeldiniz</p>

         <div className='text-container'>
            <TextField  value={values.username} onChange={handleChange} onBlur={handleBlur}
            sx={{width:"400px"}}
            id="username"
            label="Username"
            variant="standard"
            fullWidth
          />
          {errors.username && touched.username && <p className='error'>{errors.username}</p>}
         </div>
        

          <FormControl variant="standard" sx={{ width: "400px", marginTop: "20px"}}>
            <InputLabel htmlFor="standard-adornment-password">Password</InputLabel>

            <Input value={values.password} onChange={handleChange} onBlur={handleBlur}
              id="password"
              type={showPassword ? 'text' : 'password'}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    onClick={handleClickShowPassword}
                    onMouseDown={handleMouseDownPassword}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
            />
            {errors.password && touched.password && <p className='error'>{errors.password}</p>}

          </FormControl>


          <Button type='submit' variant="contained" sx={{ marginTop: "20px", width: "400px" ,backgroundColor:"white", height:"50px", borderRadius:"10px", color:"black",fontSize:"18px",fontWeight:"bold"}}> Giriş Yap
          </Button>

        </div>

        <div className='image-page'></div>
      </div>

      {success ? (
                <Alert className='alert' icon={<CheckIcon fontSize="inherit" />} severity="success">
                  Giriş Başarılı Anasayfaya yönlendiriliyorsunuz ...
                </Alert>
              ) : error ? (
                <Alert className='alert' icon={<ErrorIcon fontSize="inherit" />} severity="error">
                  Giriş bilgileri hatalı lütfen tekrar deneyiniz ...
                </Alert>
              ) : null}
    </form>
  );
}

export default Login;
