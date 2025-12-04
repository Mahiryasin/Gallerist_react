import React from 'react';
import TextField from '@mui/material/TextField';

import PersonIcon from '@mui/icons-material/Person';
import BadgeIcon from '@mui/icons-material/Badge'; 
import CreditCardIcon from '@mui/icons-material/CreditCard'; 
import { useSelector,useDispatch } from 'react-redux';

import "../Css/Record.css"
import { shcema } from './AccountYup';
import { Account } from '../Redux-Toolkit/AccontSlice';
import "../Css/Record.css";
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';
import ErrorIcon from '@mui/icons-material/Error';

import { useFormik } from 'formik';
import { useEffect } from 'react';
import { setsuccess, seterror } from '../Redux-Toolkit/AccontSlice';



function AccountStep({ onNext }) {

    
  const success = useSelector((store) => store.account.success);
  const error = useSelector((store) => store.account.error);
  const passing_page = useSelector((store) => store.account.passing_page);

   const dispatch = useDispatch();

  useEffect(() => {
    if (success || error) {
      setTimeout(() => {
       dispatch(setsuccess());
       dispatch(seterror());
      }, 3000);


      setTimeout(() => {
        if(passing_page){
           onNext();
      }
      }, 3500);
      
    }
},[success,error])

  const { values, handleChange, handleSubmit, errors, touched, handleBlur } = useFormik({
    initialValues: {
      accountNo: "",
      iban: "",
      amount: "",
      currencyCode: ""
    },
    validationSchema:shcema,
    onSubmit: (values,action) => {
      dispatch(Account(values));
      action.resetForm();
    }
  });

  return (
    <div style={{ width: '100%' }} className='Record'>
        
        <form className='Container' onSubmit={handleSubmit}>
          
          <div className="header-icon-container">
            <PersonIcon sx={{ fontSize: 50, color: '#312e81' }} />
          </div>

          <h2>Hesap Bilgileri</h2>
          <p>
            Kişisel ve Hesap Bilgilerinizi Giriniz
          </p>

          <div className="form-grid">
            
            <div className='flex'>
              <div className="input-with-icon">
                <PersonIcon className="input-icon" />
                <TextField 
                  id='accountNo' 
                  label="Hesap No" 
                  variant="standard" 
                  fullWidth
                  value={values.accountNo} 
                  onChange={handleChange} 
                  onBlur={handleBlur}
                />
              </div>
              {errors.accountNo && touched.accountNo && <p className='error'>{errors.accountNo}</p>}
            </div>

            <div className='flex'>
              <div className="input-with-icon">
                <PersonIcon className="input-icon" />
                <TextField 
                  id='iban' 
                  label="IBAN" 
                  variant="standard" 
                  fullWidth
                  value={values.iban} 
                  onChange={handleChange} 
                  onBlur={handleBlur}
                />
              </div>
              {errors.iban && touched.iban && <p className='error'>{errors.iban}</p>}
            </div>

            <div className='flex'>
              <div className="input-with-icon">
                <BadgeIcon className="input-icon" />
                <TextField 
                  id='amount' 
                  label="Bakiye" 
                  variant="standard" 
                  fullWidth
                  type="number"
                  value={values.amount} 
                  onChange={handleChange} 
                  onBlur={handleBlur}
                />
              </div>
              {errors.amount && touched.amount && <p className='error'>{errors.amount}</p>}
            </div>

            <div className='flex'>
              <div className="input-with-icon">
                <CreditCardIcon className="input-icon" />
                <TextField 
                  id='currencyCode' 
                  label="Para Birimi(TRY,USD,EUR)" 
                  variant="standard" 
                  fullWidth
                  value={values.currencyCode} 
                  onChange={handleChange} 
                  onBlur={handleBlur}
                />
              </div>
              {errors.currencyCode && touched.currencyCode && <p className='error'>{errors.currencyCode}</p>}
            </div>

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
              Hesap Bilgilerini Kaydet ve İlerle
            </button>
          </div>
        </form>
         {success ? (
          <Alert className='alert' icon={<CheckIcon fontSize="inherit" />} severity="success">
            Hesap Bilgileri Başarılı! Diğer adıma geçiliyor...
          </Alert>
        ) : error ? (
          <Alert className='alert' icon={<ErrorIcon fontSize="inherit" />} severity="error">
            Hesap Bilgileri kaydedilirken hata oluştu
          </Alert>
        ) : null}
      
      </div>
  )
}

export default AccountStep;