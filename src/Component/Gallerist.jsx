import React from 'react';
import TextField from '@mui/material/TextField';

import DirectionsCarIcon from '@mui/icons-material/DirectionsCar'; 
import BrandingWatermarkIcon from '@mui/icons-material/BrandingWatermark'; 
import LocalOfferIcon from '@mui/icons-material/LocalOffer'; 
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'; 
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn'; 
import BuildCircleIcon from '@mui/icons-material/BuildCircle'; 
import CurrencyExchangeIcon from '@mui/icons-material/CurrencyExchange'; 
import PublishedWithChangesIcon from '@mui/icons-material/PublishedWithChanges';
import { Formik, Form, Field, ErrorMessage, useFormik } from 'formik';
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';
import { useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import ErrorIcon from '@mui/icons-material/Error';




import '../Css/Gallerist.css';
import { schema } from './yup';
import { useDispatch } from 'react-redux';
import { PostCar, seterror, setvalue } from '../Redux-Toolkit/GalleristSlice';

function Gallerist() {

const dispatch=useDispatch();

   const value=useSelector((store)=>{
    return store.galerist.value;
   });
    const error=useSelector((store)=>{
    return store.galerist.error;
   });
  useEffect(()=>{
    if(value || error){
      setTimeout(() => {
         dispatch(seterror());
         dispatch(setvalue());
      }, 3000);
       
  
    }
   

  },[error,value])
   


   const {values,handleChange,handleSubmit,errors,touched,handleBlur}=useFormik({
    initialValues:{
       plaka:"",
       marka:"",
       model:"",
       yil:0,
       fiyat:0,
       HasarTutarı:0,
       paraBirimi:"",
       durum:""

    },
    validationSchema:schema,
    onSubmit:(values,action)=>{
      if(values.durum=="Satılık"){
        values.durum="SALABLE";
      }
      else if(values.durum=="Satıldı"){
        values.durum="SALED"
      }
     dispatch(PostCar(values));
      action.resetForm();
    }
    

   
   });

    
  return (
    <div className="Gallerist_Record">
      <form onSubmit={()=>{
        event.preventDefault();
        handleSubmit();
      }} className="Container">
        
        <div className="header-icon-container">
          <DirectionsCarIcon sx={{ fontSize: 40, color: '#312e81' }} />
        </div>

        <h2>Araç Kaydı</h2>
        <span>
          Sisteme yeni bir araç eklemek için aşağıdaki araç detaylarını eksiksiz doldurunuz.
        </span>

        <div className="form-grid">
          
            <div className='flex'>
            <div className="input-with-icon">
            <DirectionsCarIcon className="input-icon" />
            <TextField value={values.plaka} onChange={handleChange}   id='plaka' 
                       label="Plaka (Örn: 34 ABC 123)" onBlur={handleBlur}
              variant="standard"
              fullWidth
            />
           
          </div>
           {errors.plaka && touched.plaka &&<p className='error'>{errors.plaka}</p>}
            </div>
          

          <div className='flex'>
            <div className="input-with-icon">
            <BrandingWatermarkIcon className="input-icon" />
            <TextField value={values.marka} onChange={handleChange} id='marka' onBlur={handleBlur}
              label="Marka"
              variant="standard"
              fullWidth
            />
         
          </div>
             {errors.marka && touched.marka && <p className='error'>{errors.marka}</p>}
          </div>
          
        <div className='flex'>
           <div className="input-with-icon">
            <LocalOfferIcon className="input-icon" />
            <TextField value={values.model} onChange={handleChange} id='model'  onBlur={handleBlur}
              label="Model"
              variant="standard"
              fullWidth
            />
           

          </div>
           {errors.model && touched.model && <p className='error'>{errors.model}</p>}
        </div>
        

         <div className='flex'>
             <div className="input-with-icon">
            <CalendarMonthIcon className="input-icon" />
            <TextField value={values.yil.toString()} onChange={handleChange} id='yil'  onBlur={handleBlur}
            
              label="Üretim Yılı"
              variant="standard"
              type="number"
              fullWidth
            />
          </div>
          {errors.yil && touched.yil && <p className='error'>{errors.yil}</p>}
         </div>
       


          <div className='flex'>
          <div className="input-with-icon">
            <MonetizationOnIcon className="input-icon" />
            <TextField value={values.fiyat.toString()} onChange={handleChange} id='fiyat'  onBlur={handleBlur}
              label="Fiyat"
              variant="standard"
              type="number"
              fullWidth
            />
          </div>
            {errors.fiyat && touched.fiyat && <p className='error'>{errors.fiyat}</p>}

          </div>

          

            <div className='flex'>
             <div className="input-with-icon">
            <BuildCircleIcon className="input-icon" />
            <TextField value={values.HasarTutarı.toString()} onChange={handleChange}  
              id='HasarTutarı' onBlur={handleBlur}
              label="Hasar Tutarı"
              variant="standard"
              type="number"
              fullWidth
            />

          </div>
          {errors.HasarTutarı && touched.HasarTutarı && <p className='error'>{errors.HasarTutarı}</p>}


            </div>
          
 
        <div className='flex'>
           <div className="input-with-icon">
            <CurrencyExchangeIcon className="input-icon" />
            <TextField value={values.paraBirimi} onChange={handleChange} id='paraBirimi'
            onBlur={handleBlur}   label="Para Birimi (TRY, USD, EUR)"
              variant="standard"
              fullWidth
            />

          </div>
          {errors.paraBirimi &&touched.paraBirimi && <p className='error'>{errors.paraBirimi}</p>}
        </div>

            
         
         <div className='flex'>
           <div className="input-with-icon">
            <PublishedWithChangesIcon className="input-icon" />
            <TextField value={values.durum} onChange={handleChange} id='durum' onBlur={handleBlur}
              label="Durum (Satılık, Satıldı)"
              variant="standard"
              fullWidth
            />

          </div>
         {errors.durum &&touched.durum && <p className='error'>{errors.durum}</p>}
          
         </div>

        

        </div>
        
        <div style={{ marginTop: '50px', width: '100%' }}>
          <button  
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
              onMouseOver={(e) => {
                e.target.style.backgroundColor = '#262463';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = '#312e81';
                e.target.style.transform = 'translateY(0)';
              }}
          >
              Aracı Kaydet
          </button>
        </div>
      </form>
       { value ? <Alert className='alert' icon={<CheckIcon fontSize="inherit" />} severity="success">
     Araba Başarılı Bir şekilde Kaydedildi
    </Alert>: error  ? <Alert className='alert' icon={<ErrorIcon fontSize="inherit" />} severity="error">
    Araba kaydedilirken hata oluştu
    </Alert> : null }
      
    </div>
   
  );
}

export default Gallerist;