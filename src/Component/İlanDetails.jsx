import React, { useEffect, useState } from 'react'
import "../Css/İlanDetails.css"
import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux'


function İlanDetails() {
    const params=useParams();
   const data = useSelector((store) => store.ilanlarım.info_array);
   const [car_details,set_car_details]=useState(null);
   const [image_path,set_image_path]=useState(null);

  
     data.map((key,value)=>{
        console.log(key);
     })
      useEffect(()=>{
     data.map((key,value)=>{
        if(key.carId==params.id){
         set_car_details(key);
        }
     })
      },[data]);
      useEffect(()=>{
         if(car_details!=null){
       const resimYolu =`/${car_details.imageUrl}`
       set_image_path(resimYolu);
     
        }
      },[car_details])
      console.log(car_details);
      console.log(image_path);
   
      
  return (
    <div className='ilanDetails'>
      <div className='ilanDetails-Container'>
            <img src={image_path}></img>
       <div className='info-contanier'>
            {car_details ? (
              <>
                <h2 style={{textAlign:'center',fontSize:"30px",padding:"20px"}}>Araç Bilgileri</h2>

                 <div className='ilan-card-details-price'>
                  <span style={{fontWeight:'bold'}}>Fiyat :</span>
                  <span>{car_details.price+"  "+car_details.currencyCode}</span>
                </div>


                <div className='ilan-card-details1'>
                  <span style={{fontWeight:'bold'}}>Marka :</span>
                  <span>{car_details.brand}</span>
                </div>

                <div className='ilan-card-details1'>
                  <span style={{fontWeight:'bold'}}>Model :</span>
                  <span>{car_details.model}</span>
                </div>

                <div className='ilan-card-details1'>
                  <span style={{fontWeight:'bold'}}>Yıl :</span>
                  <span>{car_details.productionYear}</span>
                </div>

               
                <div className='ilan-card-details1'>
                  <span style={{fontWeight:'bold'}}>Durum :</span>
                  <span>{car_details.statusCode}</span>
                </div>

                <div className='ilan-card-details1'>
                  <span style={{fontWeight:'bold'}}>damagePrice :</span>
                  <span>{car_details.damagePrice}</span>
                </div>
                  <div className='ilan-card-details1'>
                  <span style={{fontWeight:'bold'}}>plaka :</span>
                  <span>{car_details.plaka}</span>
                </div>
                 <div className='ilan-card-details1'>
                  <span style={{fontWeight:'bold'}}>productionYear :</span>
                  <span>{car_details.productionYear}</span>
                </div>
                
              </>
            ) : (
              <p style={{textAlign:'center', color:'white'}}>Yükleniyor...</p>
            )}
        </div>
        </div>
      </div>
    
  )
}

export default İlanDetails
