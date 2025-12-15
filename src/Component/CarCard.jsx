import React from 'react'
import "../Css/Carcard.css"
import cars from "../assets/indir.jpeg"
import { useNavigate } from 'react-router';
function CarCard({car_info}) {
  const naviagte=useNavigate();
  if (!car_info || !car_info.car) {
    return null;
  }
  const {car,firstImageUr,ownerUserId}=car_info;
  const {id,createDate,plaka,brand,model,damagePrice,price,productionYear,statusCode,currencyCode}=car;
  const path=`/${firstImageUr}`;
  return (
    <div className='Card'>
    <img src={path}></img>
    <div className='property-container'>
     <h3>{brand}</h3>
     <p>{model}</p>
    </div>
    
    <div className='gray-background'>
        <p>{productionYear}</p>
        <p>{damagePrice}</p>
        <p>{plaka}</p>
        <p>{statusCode}</p>
    </div>
    <h4>{price+" "+currencyCode}</h4>
    <button type='submit'onClick={()=>naviagte(`/SatısDetails/${id}`)} className='Card-button'>Satın Al</button>

    </div>

  )
}

export default CarCard
