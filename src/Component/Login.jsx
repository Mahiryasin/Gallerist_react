import React from 'react';
import "../Css/Login.css";

import { TextField, Input, InputAdornment, IconButton } from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import Button from '@mui/material/Button';

function Login() {

  const [showPassword, setShowPassword] = React.useState(false);

  const handleClickShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  return (
    <div className='Login'>
      <div className='Containers'>
        <div className='sub-login_page'>

          <p>Tekrardan Hoşgeldiniz</p>

          <TextField
            id="standard-basic"
            label="Username"
            variant="standard"
            fullWidth
          />

          <Input
            id="standard-adornment-password"
            type={showPassword ? 'text' : 'password'}
            fullWidth
            style={{ marginTop: "20px" }}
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

          <Button variant="contained">Contained</Button>


        </div>

        <div className='image-page'></div>
      </div>
    </div>
  );
}

export default Login;
