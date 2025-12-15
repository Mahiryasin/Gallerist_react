import React, { useState, useEffect } from 'react';
import "../Css/SatilanAraclarım.css"

import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn'; 
import IlanCard from './IlanCard'; 

import { 
    fetchSoldCount, 
    fetchNewestSoldCars, 
    fetchOldestSoldCars,
    fetchTotalEarnings 
} from '../Redux-Toolkit/SatisSlice'; 

import { useDispatch, useSelector } from 'react-redux';

function SatilanAraclarim() {

  const [sortOption, setSortOption] = useState("newest");
  const [currency, setCurrency] = useState("TRY"); 
  
  const dispatch = useDispatch();

  const isLogin = useSelector((store) => store.Authentication.isLogin);
  const user_id = useSelector((store) => store.Authentication.id);
  const token = useSelector((store) => store.Authentication.token);
  
  const data = useSelector((store) => store.satis.info_array);
  const totalCars = useSelector((store) => store.satis.info_count);
  
  const totalEarnings = useSelector((store) => store.satis.total_earnings); 

  console.log("Gelen Satış Verisi:", data);
  console.log("Toplam Kazanç:", totalEarnings); 
  useEffect(() => {
    if (isLogin && user_id) {
      dispatch(fetchSoldCount({ user_id, token }));
      dispatch(fetchNewestSoldCars({ user_id, token }));
      dispatch(fetchTotalEarnings({ user_id, token, currency: "TRY" }));
    }
  }, [isLogin, user_id, token, dispatch]);

  const handleCurrencyChange = (e) => {
      const selectedCurrency = e.target.value;
      setCurrency(selectedCurrency);
      dispatch(fetchTotalEarnings({ user_id, token, currency: selectedCurrency }));
  }

  const handleSortChange = (e) => {
    const selected = e.target.value;
    setSortOption(selected);

    if (selected === "newest") {
        dispatch(fetchNewestSoldCars({ user_id, token }));
    } else if (selected === "oldest") {
        dispatch(fetchOldestSoldCars({ user_id, token }));
    }
  }

  return (
    <div className='ilan-page'> 
      
      <div className="stats-header-container">
        
        <div className="left-stats-wrapper">
            
            <div className="stat-item">
                <div className="stat-icon-wrapper">
                    <DirectionsCarIcon sx={{ fontSize: 26, color: 'white' }} />
                </div>
                <div className="stat-text-group">
                    <span className="stat-title">Satılan Araç</span>
                    <span className="stat-value">{totalCars || 0} Adet</span>
                </div>
            </div>

            <div className="stat-item">
                <div className="stat-icon-wrapper money-icon-bg">
                    <MonetizationOnIcon sx={{ fontSize: 26, color: 'white' }} />
                </div>
                <div className="stat-text-group">
                    <span className="stat-title">Toplam Kazanç</span>
                    <span className="stat-value">
                        {(totalEarnings || 0).toLocaleString('tr-TR', )} {currency}
                    </span>
                </div>
            </div>

        </div>

        <div className="right-filters-wrapper">
            
            <select 
                className="custom-dropdown currency-select"
                value={currency}
                onChange={handleCurrencyChange}
            >
                <option value="TRY">TRY ₺</option>
                <option value="USD">USD $</option>
                <option value="EUR">EUR €</option>
            </select>

            <select 
                className="custom-dropdown sort-select" 
                value={sortOption} 
                onChange={handleSortChange}
            >
                <option value="newest">Yeniden eskiye sırala</option>
                <option value="oldest">Eskiden yeniye sırala</option>
            </select>
        </div>

      </div>

      <div className='card-container'>
        {data && data.length > 0 ? (
            data.map((car) => (
                <IlanCard key={car.carId} details={car} /> 
            ))
        ) : (
            <div style={{color: 'white', textAlign: 'center', width: '100%', marginTop: '20px', fontSize: '1.2rem'}}>
                Henüz satılmış bir aracınız bulunmamaktadır.
            </div>
        )}
      </div>

    </div>
  )
}

export default SatilanAraclarim;