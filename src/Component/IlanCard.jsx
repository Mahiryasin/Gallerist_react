
import React from 'react';
import "../Css/ilanCard.css";
import DefaultCar from "../assets/indir.jpeg"; 
import Button from '@mui/material/Button';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CloseIcon from '@mui/icons-material/Close';
import { deleteCar } from '../Redux-Toolkit/İlanlar';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

function IlanCard({ details }) {

  const { galleristFirstName, galleristLastName, brand, imageUrl, statusCode, createDate, carId } = details;

  const dispatch = useDispatch();
  const token = useSelector((store) => store.Authentication.token);
  const Navigate = useNavigate();

  const resimYolu = imageUrl ? `/${imageUrl}` : DefaultCar;

  const handleDetailClick = () => {
    if (statusCode === 'SALED') {
      Navigate(`/SaledDetails/${carId}`);
    } else {
      Navigate(`/İlanDetails/${carId}`);
    }
  };

  return (
    <div className="ilan-card">
      <button className='icon-button' onClick={() => 
      

      
      dispatch(deleteCar({ token, carId }))}> 
     {(statusCode == 'SALED') ? null :   <CloseIcon className='close-icon'/>}
      </button>
    
      <img 
        src={resimYolu} 
        alt={`${brand} İlan Resmi`} 
      />
      
      <div className="card-info">
        <div className='ilan-card-details'>
          <span>Satıcı isim :</span>
          <span>{galleristFirstName}</span>
        </div>
        <div className='ilan-card-details'>
          <span>Satıcı soyisim :</span>
          <span>{galleristLastName}</span>
        </div>
        <div className='ilan-card-details'>
          <span>Marka :</span>
          <span>{brand}</span>
        </div>
        <div className='ilan-card-details'>
          <span>Durum :</span>
          <span style={statusCode=='SALABLE' ? {color:"green",fontWeight:"bold"}:{color:"red",fontWeight:"bold"}}>
            {statusCode}
          </span>
        </div>
        <div className='ilan-card-details'>
          <span>İlan Tarihi</span>
          <span style={{fontFamily:"verdana"}}>{createDate}</span>
        </div>

        <Button 
          onClick={handleDetailClick}
          variant="outlined" 
          startIcon={<VisibilityIcon />} 
          sx={{
            width:"200px",
            borderRadius:"10px",
            marginTop: 2,          
            color: '#333',          
            borderColor: '#ccc',    
            backgroundColor: 'transparent', 
            textTransform: 'none',  
            transition: 'all 0.3s ease', 
            '&:hover': {
              backgroundColor: 'rgba(0, 0, 0, 0.08)', 
              borderColor: '#999'   
            }
          }}
        >
          Detayları Gör
        </Button>
        
      </div>
    </div>
  );
}

export default IlanCard;