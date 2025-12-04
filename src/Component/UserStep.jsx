import React, { useEffect } from 'react';
import TextField from '@mui/material/TextField';
import { useFormik } from 'formik';
import { useSelector, useDispatch } from 'react-redux';
import * as Yup from 'yup';

import PersonIcon from '@mui/icons-material/Person';
import LockIcon from '@mui/icons-material/Lock';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';
import ErrorIcon from '@mui/icons-material/Error';

import "../Css/Record.css"; 
import "../Css/UserSte.css"; 
import { seterror, setsuccess, User } from '../Redux-Toolkit/UserSlice';





const userSchema = Yup.object({
    username: Yup.string()
        .required("Kullanıcı adı zorunludur")
        .min(3, "Kullanıcı adı en az 3 karakter olmalıdır"),
    password: Yup.string()
        .required("Şifre zorunludur")
        .min(6, "Şifre en az 6 karakter olmalıdır"),
    passwordAgain: Yup.string()
        .required("Şifre tekrarı zorunludur")
        .oneOf([Yup.ref('password'), null], 'Şifreler eşleşmiyor') // Şifre eşleşme kontrolü
});

function UserStep({ onNext }) {

   
    const success = useSelector((store) => store.User.success); 
    const error = useSelector((store) => store.User.error);
    const passing_page = useSelector((store) => store.User.passing_page);


    const dispatch = useDispatch();

    useEffect(() => {
        if (success || error) {
            setTimeout(() => {
               setsuccess();
               seterror();
            }, 3000);

            setTimeout(() => {
                if (passing_page) {
                   onNext();
                   }
            }, 3500);
        }
    }, [success, error, passing_page, dispatch]);

    const { values, handleChange, handleSubmit, errors, touched, handleBlur } = useFormik({
        initialValues: {
            username: "",
            password: "",
            passwordAgain: ""
        },
        validationSchema: userSchema,
        onSubmit: (values, action) => {
            const payload = {
                username: values.username,
                password: values.password,
            };
            
            dispatch(User(payload));
            
            
            action.resetForm();
        }
    });

    return (
        <div style={{ width: '100%' }} className='Record'>

            <form className='Container' onSubmit={handleSubmit}>

                <div className="header-icon-container">
                    <LockIcon sx={{ fontSize: 50, color: '#312e81' }} />
                </div>

                <h2>Giriş Bilgileri</h2>
                <p>
                    Hesabınız İçin Kullanıcı Adı ve Şifre Belirleyiniz
                </p>

               
                <div className="user-form-grid">

                    <div className='flex full-width-row'>
                        <div className="input-with-icon" style={{width: '100%'}}>
                            <PersonIcon className="input-icon" />
                            <TextField
                                id='username'
                                label="Kullanıcı Adı"
                                variant="standard"
                                fullWidth
                                value={values.username}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </div>
                    </div>
                    {errors.username && touched.username && <p className='error' style={{marginTop: '-15px'}}>{errors.username}</p>}

               
                    <div className='flex full-width-row'>
                        <div className="input-with-icon" style={{width: '100%'}}>
                            <LockIcon className="input-icon" />
                            <TextField
                                id='password'
                                label="Şifre"
                                variant="standard"
                                type="password" 
                                fullWidth
                                value={values.password}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </div>
                    </div>
                    {errors.password && touched.password && <p className='error' style={{marginTop: '-15px'}}>{errors.password}</p>}

                    <div className='flex full-width-row'>
                        <div className="input-with-icon" style={{width: '100%'}}>
                            <VpnKeyIcon className="input-icon" />
                            <TextField
                                id='passwordAgain'
                                label="Şifre Tekrar"
                                variant="standard"
                                type="password"
                                fullWidth
                                value={values.passwordAgain}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </div>
                    </div>
                    {errors.passwordAgain && touched.passwordAgain && <p className='error' style={{marginTop: '-15px'}}>{errors.passwordAgain}</p>}

                </div>
                  <div style={{ marginTop: '30px', width: '100%' }}>
            <button 
              type="submit" 
              style={{
                  backgroundColor: '#312e81',
                  color: 'white',
                  border: 'none',
                  width: '100%',
                  padding: '16px',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(49, 46, 129, 0.25)',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
              }}
            >
              Giriş Bilgilerini Kaydet ve İlerle
            </button>
          </div>

            </form>

            {success ? (
                <Alert className='alert' icon={<CheckIcon fontSize="inherit" />} severity="success" sx={{ mt: 2 }}>
                    Kullanıcı Kaydı Başarıyla Tamamlandı!
                </Alert>
            ) : error ? (
                <Alert className='alert' icon={<ErrorIcon fontSize="inherit" />} severity="error" sx={{ mt: 2 }}>
                    Kayıt sırasında bir hata oluştu.
                </Alert>
            ) : null}

        </div>
    )
}

export default UserStep;