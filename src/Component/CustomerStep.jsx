import React, { useEffect, useState } from 'react';
import TextField from '@mui/material/TextField';
import { useFormik } from 'formik';
import { useSelector, useDispatch } from 'react-redux';

import PersonIcon from '@mui/icons-material/Person'; 
import BadgeIcon from '@mui/icons-material/Badge'; 
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';
import ErrorIcon from '@mui/icons-material/Error';

import "../Css/Record.css";

import { customerSchema } from './CustomerYup'; 
import { Customer, Gallerist } from '../Redux-Toolkit/CustomerSlice';
import { setsuccess,seterror } from '../Redux-Toolkit/CustomerSlice';
import { useNavigate } from 'react-router';

function CustomerStep({onNext}) {

  const success = useSelector((store) => store.Customer.success);
  const error = useSelector((store) => store.Customer.error);
  const passing_page = useSelector((store) => store.Customer.passing_page);
  const user_id=useSelector((store)=>store.User.user_id);
  const account_id=useSelector((store)=>store.account.account_id);
  const address_id=useSelector((store)=>store.Address.address_id);

  seterror();

 

  const dispatch = useDispatch();
  const Navigate=useNavigate();
  useEffect(()=>{
   dispatch(setsuccess());
   dispatch(seterror());
  },[])

  useEffect(() => {
    if (success || error) {
      setTimeout(() => {
        dispatch(setsuccess());
        dispatch(seterror());
      }, 3000);

      setTimeout(() => {
        if(passing_page){
             alert("Kayıt Başarıyla Tamamlandı! Giriş sayfasına yönlendiriliyorsunuz...");
              Navigate("/Anasayfa");
          
        }
      }, 3500);
    }
  }, [success, error, passing_page, dispatch, onNext]);

  const { values, handleChange, handleSubmit, errors, touched, handleBlur } = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      tckn: "",
      birthOfDate: ""
    },
    validationSchema: customerSchema,
    onSubmit: (values, action) => {
      const payload={
        ...values, accountId: account_id,
           addressId: address_id,userId:user_id
      }
      dispatch(Customer(payload));
      dispatch(Gallerist(payload));
      action.resetForm();
    }
  });

  return (
    <div style={{ width: '100%' }} className='Record'>
        
        <form className='Container' onSubmit={handleSubmit}>
          
          <div className="header-icon-container">
            <BadgeIcon sx={{ fontSize: 50, color: '#312e81' }} />
          </div>

          <h2>Kişisel Bilgiler</h2>
          <p>
            Lütfen Kimlik Bilgilerinizi Eksiksiz Giriniz
          </p>

          <div className="form-grid">
            
            <div  className='flex'>
              <div className="input-with-icon">
                <PersonIcon className="input-icon" />
                <TextField 
                  id='firstName' 
                  label="Ad" 
                  variant="standard" 
                  fullWidth
                  value={values.firstName} 
                  onChange={handleChange} 
                  onBlur={handleBlur}
                />
              </div>
              {errors.firstName && touched.firstName && <p className='error'>{errors.firstName}</p>}
            </div>

            <div className='flex'>
              <div className="input-with-icon">
                <PersonIcon className="input-icon" />
                <TextField 
                  id='lastName' 
                  label="Soyad" 
                  variant="standard" 
                  fullWidth
                  value={values.lastName} 
                  onChange={handleChange} 
                  onBlur={handleBlur}
                />
              </div>
              {errors.lastName && touched.lastName && <p className='error'>{errors.lastName}</p>}
            </div>

            <div className='flex'>
              <div className="input-with-icon">
                <BadgeIcon className="input-icon" />
                <TextField 
                  id='tckn' 
                  label="TCKN (Kimlik No)" 
                  variant="standard" 
                  fullWidth
                  type="number" 
                  inputProps={{ maxLength: 11 }}
                  value={values.tckn} 
                  onChange={handleChange} 
                  onBlur={handleBlur}
                />
              </div>
              {errors.tckn && touched.tckn && <p className='error'>{errors.tckn}</p>}
            </div>

            <div className='flex'>
              <div className="input-with-icon">
                <CalendarMonthIcon className="input-icon" />
                <TextField 
                  id='birthOfDate' 
                  variant="standard" 
                  fullWidth
                  type="date"
                  helperText="Doğum Tarihi"
                  value={values.birthOfDate} 
                  onChange={handleChange} 
                  onBlur={handleBlur}
                />
              </div>
              {errors.birthOfDate && touched.birthOfDate && <p className='error'>{errors.birthOfDate}</p>}
            </div>

          </div>

           <div style={{ marginTop: '40px', width: '100%' }}>
                    <button
                        type="submit"
                        className="btn-finish" 
                        style={{
                            width: '100%',
                            padding: '16px',
                            borderRadius: '8px',
                            fontSize: '16px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            color: 'white',
                            border: 'none',
                            boxShadow: '0 4px 12px rgba(46, 125, 50, 0.25)',
                            textTransform: 'uppercase',
                            letterSpacing: '1px'
                        }}
                    >
                        Kaydı Tamamla
                    </button>
                </div>

        
        </form>

        {success ? (
          <Alert className='alert' icon={<CheckIcon fontSize="inherit" />} severity="success" sx={{ mt: 2 }}>
            Kişisel Bilgiler Başarıyla Kaydedildi!
          </Alert>
        ) : error ? (
          <Alert className='alert' icon={<ErrorIcon fontSize="inherit" />} severity="error" sx={{ mt: 2 }}>
            Kayıt sırasında bir hata oluştu.
          </Alert>
        ) : null}
      
      </div>
  )
}

export default CustomerStep;