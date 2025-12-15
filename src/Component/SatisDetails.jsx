import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import "../Css/SatisDetails.css"; 
import PersonIcon from '@mui/icons-material/Person'; 
import { useDispatch, useSelector } from 'react-redux';
import { Get_Gallerist_By_Car } from '../Redux-Toolkit/Account_CustomerSlice';
import { SaledCar, set_success_error } from '../Redux-Toolkit/CustomerLoginSlice';
import { Alert } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import ErrorIcon from '@mui/icons-material/Error';



function SatisDetails() {
  const { id } = useParams(); 
  const dispatch = useDispatch();

  const carList = useSelector((store) => store.CustomerLogin.data);
  const user_id = useSelector((store) => store.Authentication.id);
  const data=useSelector((store)=>store.Customer_Address_info.data);
  const token = useSelector((store) => store.Authentication.token);

  const success=useSelector((store)=>store.CustomerLogin.success);
   
   const error_bakiye=useSelector((store)=>store.CustomerLogin.error_bakiye);
  const error_satis=useSelector((store)=>store.CustomerLogin.error_satis);

  const [selectedCarInfo, setSelectedCarInfo] = useState(null);
  
  useEffect(()=>{

    setTimeout(() => {
         dispatch(set_success_error());
    }, 3000);
   
  },[dispatch,success,error_bakiye,error_satis])

  useEffect(() => {
    if (carList && carList.length > 0) {
      const found = carList.find(
        item => item.car && String(item.car.id) === String(id)
      );
      if (found) {
        setSelectedCarInfo(found);
      }
    }
  }, [id, carList]);
  useEffect(()=>{
    dispatch(Get_Gallerist_By_Car({car_id:id,token}))
  },[id,carList])

  if (!selectedCarInfo) {
    return (
      <div className='details-container' style={{ justifyContent: 'center', marginTop: '50px' }}>
        <h3>Araç bilgileri yükleniyor...</h3>
      </div>
    );
  }

  const { car, firstImageUr, ownerUserId } = selectedCarInfo;
  const imageSrc = `/${firstImageUr}`;

  const {
    id: carId,
    createDate,
    plaka,
    brand,
    model,
    damagePrice,
    price,
    productionYear,
    statusCode,
    currencyCode
  } = car;

  const formattedDate = createDate
    ? new Date(createDate).toLocaleDateString('tr-TR')
    : 'Belirtilmemiş';

  return (
    <div className='container-satis'>
      <div className='details-container'>
        
        <div className='image-section'>
          <img
            src={imageSrc}
            alt={`${brand} ${model}`}
          />
        </div>

        <div className='info-section'>
        
          
          <div className='car-header'>
            <h1>{brand} {model}</h1>
            <div className='car-sub-info'>
              <span className='badge'>{productionYear}</span>
              <span>•</span>
              <span className='badge status' style={{ color: '#007bff' }}>
                {statusCode === 'SALABLE' ? 'Satılık' : statusCode}
              </span>
              <span>•</span>
              <span>İlan Tarihi: {formattedDate}</span>
            </div>
          </div>

          <div className='price-box'>
            <span className='price-label'>Satış Fiyatı</span>
            <div className='price-value'>
              {price} {currencyCode}
            </div>
          </div>

          <ul className='specs-list'>
            <li>
              <span className='spec-label'>Marka</span>
              <span className='spec-value'>{brand}</span>
            </li>
            <li>
              <span className='spec-label'>Model</span>
              <span className='spec-value'>{model}</span>
            </li>
            <li>
              <span className='spec-label'>Yıl</span>
              <span className='spec-value'>{productionYear}</span>
            </li>
            <li>
              <span className='spec-label'>Plaka</span>
              <span className='spec-value' style={{ textTransform: 'uppercase' }}>
                {plaka}
              </span>
            </li>
            <li>
              <span className='spec-label'>Hasar Durumu</span>
              <span
                className='spec-value'
                style={{
                  color: damagePrice > 0 ? '#dc3545' : '#28a745',
                  fontWeight: 'bold'
                }}
              >
                {damagePrice > 0
                  ? `${damagePrice} ${currencyCode} Hasarlı`
                  : 'Hasarsız / Değişensiz'}
              </span>
            </li>
            <li>
              <span className='spec-label'>İlan No</span>
              <span className='spec-value'>#{carId}</span>
            </li>
          </ul>

          <div className='seller-card'>
            <div className='seller-title'>Satıcı Bilgileri</div>
            <div className='seller-name'>
              <PersonIcon style={{ color: '#007bff', fontSize: '28px' }} />
              <div style={{ marginLeft: '10px' }}>
                <span>{data.firstName+" "+data.lastName}</span>
                <div style={{ fontSize: '12px', color: '#777' }}>
                  Onaylı Satıcı
                </div>
              </div>
            </div>
          </div>

          <button
            className='buy-btn'
            onClick={() => dispatch(SaledCar({ car_id: carId, user_id,token }))}
          >
            Hemen Satın Al
          </button>
          {success ? (
  <Alert
    className="alert"
    icon={<CheckIcon fontSize="inherit" />}
    severity="success"
  >
    Arabayı satın alma işleminiz hatasız gerçekleşti ...
  </Alert>
) : error_bakiye ? (
  <Alert
    className="alert"
    icon={<ErrorIcon fontSize="inherit" />}
    severity="error"
  >
    Bakiyeniz yetersiz
  </Alert>
) : error_satis ? (
  <Alert
    className="alert"
    icon={<ErrorIcon fontSize="inherit" />}
    severity="error"
  >
    Araba satılamaz durumda
  </Alert>
) : null}

              

        </div>
      </div>
    </div>
  );
}

export default SatisDetails;
