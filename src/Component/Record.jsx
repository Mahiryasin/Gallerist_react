import React, { useEffect, useState } from 'react';
import "../Css/Record.css";
import TextField from '@mui/material/TextField';
import HomeIcon from '@mui/icons-material/Home';
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';
import ErrorIcon from '@mui/icons-material/Error';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import AddHomeWorkIcon from '@mui/icons-material/AddHomeWork';
import EmojiTransportationIcon from '@mui/icons-material/EmojiTransportation';
import AddRoadIcon from '@mui/icons-material/AddRoad';
import { useFormik } from 'formik';
import { schema } from './RecordYup'; 
import { useDispatch, useSelector } from 'react-redux';
import { error_false, saveAddress, success_false } from '../Redux-Toolkit/AddressSlice';

// Parent component'ten (Stepper) gelen onNext fonksiyonunu alıyoruz
function AddressStep({ onNext }) {
  
  const success = useSelector((store) => store.Address.success);
  const error = useSelector((store) => store.Address.error);
  const passing_page = useSelector((store) => store.Address.passing_page);

   const dispatch = useDispatch();

  useEffect(() => {
    if (success || error) {
      setTimeout(() => {
       dispatch(error_false());
       dispatch(success_false());
      }, 3000);


      setTimeout(() => {
        if(passing_page){
           onNext();
      }
      }, 3500);
      
    }
})
  
  const { values, handleChange, handleSubmit, errors, touched, handleBlur } = useFormik({
    initialValues: {
      city: "",
      district: "",
      neighbourd: "",
      street: ""
    },
    validationSchema: schema,
    onSubmit: (values, action) => {
   dispatch(saveAddress(values));
      action.resetForm();
    }
  });

  return (
    <div className='Record'>
        <form onSubmit={handleSubmit} className="Container">
          
          <div className="header-icon-container">
            <HomeIcon sx={{ fontSize: 40, color: '#312e81' }} />
          </div>

          <h2>Adres Bilgileri</h2>
          <span style={{color:"white"}}>
            Sisteme Adres Bilgilerinizi Ekleyiniz
          </span>

          <div className="form-grid">
            
            <div className='flex'>
              <div className="input-with-icon">
                <LocationCityIcon className="input-icon" />
                <TextField value={values.city} onChange={handleChange} onBlur={handleBlur}
                  id='city' label="Şehir ismi" variant="standard" fullWidth
                />
              </div>
              {errors.city && touched.city && <p className='error'>{errors.city}</p> }
            </div>

            <div className='flex'>
              <div className="input-with-icon">
                <AddHomeWorkIcon className="input-icon" />
                <TextField value={values.district} onChange={handleChange} onBlur={handleBlur}
                  id='district' label="İlçe" variant="standard" fullWidth
                />
              </div>
              {errors.district && touched.district && <p className='error'>{errors.district}</p> }
            </div>

            <div className='flex'>
              <div className="input-with-icon">
                <EmojiTransportationIcon className="input-icon" />
                <TextField value={values.neighbourd} onChange={handleChange} onBlur={handleBlur}
                  id='neighbourd' label="Mahalle" variant="standard" fullWidth
                />
              </div>
              {errors.neighbourd && touched.neighbourd && <p className='error'>{errors.neighbourd}</p> }
            </div>

            <div className='flex'>
              <div className="input-with-icon">
                <AddRoadIcon className="input-icon" />
                <TextField value={values.street} onChange={handleChange} onBlur={handleBlur}
                  id='street' label="Cadde" variant="standard" fullWidth
                />
              </div>
              {errors.street && touched.street && <p className='error'>{errors.street}</p> }
            </div>
          </div>

          <div style={{ marginTop: '50px', width: '100%' }}>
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
              Adres Bilgilerini Kaydet ve İlerle
            </button>
          </div>
        </form>

        {success ? (
          <Alert className='alert' icon={<CheckIcon fontSize="inherit" />} severity="success">
            Adres Başarılı! Diğer adıma geçiliyor...
          </Alert>
        ) : error ? (
          <Alert className='alert' icon={<ErrorIcon fontSize="inherit" />} severity="error">
            Adres kaydedilirken hata oluştu
          </Alert>
        ) : null}
      
      </div>
  )
}

export default AddressStep;