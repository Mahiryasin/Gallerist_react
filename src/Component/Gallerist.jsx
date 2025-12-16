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
import { useFormik } from 'formik';
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';
import { useSelector } from 'react-redux';
import { useEffect, useState, useRef } from 'react';
import ErrorIcon from '@mui/icons-material/Error';
import AddIcon from '@mui/icons-material/Add';

import '../Css/Gallerist.css';
import { schema } from './yup';
import { useDispatch } from 'react-redux';
import { PostCar, seterror, setvalue } from '../Redux-Toolkit/GalleristSlice';

function Gallerist() {

  const fileRef = useRef(null);

  const dispatch=useDispatch();
     const token=useSelector((store)=>{
           return store.Authentication.token;
        });
      const user_id=useSelector((store)=>{
                 return store.Authentication.id;
              });

  const value=useSelector((store)=>store.galerist.value);
  const error=useSelector((store)=>store.galerist.error);
  const [photo,setphoto]=useState(null);
  useEffect(()=>{
      dispatch(seterror());
      dispatch(setvalue());
  },[])
  useEffect(()=>{
    if(value || error){
      setTimeout(() => {
        dispatch(seterror());
        dispatch(setvalue());
      }, 3000);
    }
  },[error,value]);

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
      if(values.durum==="Satılık"){
        values.durum="SALABLE";
      }
      else if(values.durum==="Satıldı"){
        values.durum="SALED";
      }
      dispatch(PostCar({values,photo,token,user_id}));
      action.resetForm();
    }
  });

  return (
    <div className="Gallerist_Record">
      <form onSubmit={(event)=>{
        event.preventDefault();
        handleSubmit();
      }} className="Container">
        
        <div className="header-icon-container">
          <DirectionsCarIcon sx={{ fontSize: 40, color: '#312e81' }} />
        </div>

        <h2>Araç Kaydı</h2>
        <span>Sisteme yeni bir araç eklemek için aşağıdaki araç detaylarını eksiksiz doldurunuz.</span>

        <div className="form-grid">
          
          <div className='flex'>
            <div className="input-with-icon">
              <DirectionsCarIcon className="input-icon" />
              <TextField value={values.plaka} onChange={handleChange} id='plaka'
                label="Plaka (Örn: 34 ABC 123)" onBlur={handleBlur}
                variant="standard" fullWidth
              />
            </div>
            {errors.plaka && touched.plaka && <p className='error'>{errors.plaka}</p>}
          </div>

          <div className='flex'>
            <div className="input-with-icon">
              <BrandingWatermarkIcon className="input-icon" />
              <TextField value={values.marka} onChange={handleChange} id='marka'
                label="Marka" variant="standard" onBlur={handleBlur} fullWidth
              />
            </div>
            {errors.marka && touched.marka && <p className='error'>{errors.marka}</p>}
          </div>
          
          <div className='flex'>
            <div className="input-with-icon">
              <LocalOfferIcon className="input-icon" />
              <TextField value={values.model} onChange={handleChange} id='model'
                label="Model" variant="standard" onBlur={handleBlur} fullWidth
              />
            </div>
            {errors.model && touched.model && <p className='error'>{errors.model}</p>}
          </div>

          <div className='flex'>
            <div className="input-with-icon">
              <CalendarMonthIcon className="input-icon" />
              <TextField value={values.yil.toString()} onChange={handleChange} id='yil'
                label="Üretim Yılı" variant="standard" type="number" onBlur={handleBlur} fullWidth
              />
            </div>
            {errors.yil && touched.yil && <p className='error'>{errors.yil}</p>}
          </div>

          <div className='flex'>
            <div className="input-with-icon">
              <MonetizationOnIcon className="input-icon" />
              <TextField value={values.fiyat.toString()} onChange={handleChange} id='fiyat'
                label="Fiyat" variant="standard" type="number" onBlur={handleBlur} fullWidth
              />
            </div>
            {errors.fiyat && touched.fiyat && <p className='error'>{errors.fiyat}</p>}
          </div>

          <div className='flex'>
            <div className="input-with-icon">
              <BuildCircleIcon className="input-icon" />
              <TextField value={values.HasarTutarı.toString()} onChange={handleChange} id='HasarTutarı'
                label="Hasar Tutarı" variant="standard" type="number" onBlur={handleBlur} fullWidth
              />
            </div>
            {errors.HasarTutarı && touched.HasarTutarı && <p className='error'>{errors.HasarTutarı}</p>}
          </div>

          <div className='flex'>
            <div className="input-with-icon">
              <CurrencyExchangeIcon className="input-icon" />
              <TextField value={values.paraBirimi} onChange={handleChange} id='paraBirimi'
                label="Para Birimi (TRY, USD, EUR)" variant="standard" onBlur={handleBlur} fullWidth
              />
            </div>
            {errors.paraBirimi && touched.paraBirimi && <p className='error'>{errors.paraBirimi}</p>}
          </div>

          <div className='flex'>
            <div className="input-with-icon">
              <PublishedWithChangesIcon className="input-icon" />
              <TextField value={values.durum} onChange={handleChange} id='durum'
                label="Durum (Satılık, Satıldı)" variant="standard" onBlur={handleBlur} fullWidth
              />
            </div>
            {errors.durum && touched.durum && <p className='error'>{errors.durum}</p>}
          </div>

         
          <div className='files' style={{display:"flex",flexDirection:"row",gap:"10px",alignItems:"center"}}>
            
            <div 
              className='circle-file'
              onClick={() => fileRef.current.click()}
            >
              <AddIcon sx={{color:"white"}}/>
            </div>

            <input 
              type='file'
              ref={fileRef}
              style={{ display: "none" }}
              onChange={(e) => {
                console.log("Seçilen dosya:", e.target.files[0]);
                setphoto(e.target.files[0].name);
              }}
            />

            <p style={{color:"white"}}>Araç Resmi ekle</p>

          </div>

        </div>
        
        <div style={{ marginTop: '50px', width: '100%' }}>
          <button  type='submit'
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
            ARACI KAYDET
          </button>
        </div>
      </form>

      { value ? 
        <Alert className='alert' icon={<CheckIcon fontSize="inherit" />} severity="success">
          Araba Başarılı Bir şekilde Kaydedildi
        </Alert>
        : error ?
        <Alert className='alert' icon={<ErrorIcon fontSize="inherit" />} severity="error">
          Araba kaydedilirken hata oluştu
        </Alert>
        : null
      }
      
    </div>
  );
}

export default Gallerist;
