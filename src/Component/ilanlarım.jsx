import React, { useState, useEffect } from 'react'; // useEffect eklendi
import "../Css/ilan.css";
import FilterListIcon from '@mui/icons-material/FilterList';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import IlanCard from './IlanCard';
import { count, fetchNewestCars, fetchOldestCars, info } from '../Redux-Toolkit/İlanlar';
import { useDispatch, useSelector } from 'react-redux';


function Ilanlar() {

   
  const [sortOption, setSortOption] = useState("newest");
  
  const dispatch = useDispatch();

  const isLogin = useSelector((store) => store.Authentication.isLogin);
  const user_id = useSelector((store) => store.Authentication.id);
  const token = useSelector((store) => store.Authentication.token);
  
 const data = useSelector((store) => store.ilanlarım.info_array);
 const counter = useSelector((store) => store.ilanlarım.info_count);

 console.log(data);



  useEffect(() => {
    if (isLogin && user_id) {
      dispatch(info({ user_id, token }));
      dispatch(count({ user_id, token }));
     
    }
    console.log(data);
  }, [isLogin]);

  const totalCars =counter;
  console.log(totalCars);
 const handleSortChange=(e)=>{
   const selected=e.target.value;
   if(selected=="newest"){
    console.log("yeniden eskiye gore");
    setSortOption(selected);
    dispatch(fetchNewestCars({user_id,token}));
   }
   else if(selected=="oldest"){
    setSortOption(selected);
    dispatch(fetchOldestCars({user_id,token}));
   }
  }

  return (
    <div className='ilan-page'>
      
      <div className="glass-header">
        <div className="stat-box">
          <div className="icon-circle">
            <DirectionsCarIcon sx={{ fontSize: 30, color: 'white' }} />
          </div>
          <div className="stat-info">
            <span className="stat-label">İlandaki Araçlarım</span>
            <span className="stat-number">{totalCars}</span>
          </div>
        </div>

        <div className="filter-container">
          <div className="filter-icon-wrapper">
            <FilterListIcon sx={{ color: '#555' }} />
          </div>
          
          <select 
            className="stylish-select" 
            value={sortOption} 
            onChange={handleSortChange}
          >
            <option value="newest"> Yeniden eskiye göre sırala</option>
            <option value="oldest"> Eskiden yeniye göre sırala</option>
           
          </select>
        </div>
      </div>

      <div className='card-container'>
        {data && data.map((car,index) => (
          <IlanCard key={index} details={car} />
        ))}
        
        {(!data || data.length === 0) && (
            <p style={{color:'white', textAlign:'center', width:'100%'}}>Henüz ilan bulunmamaktadır.</p>
        )}
      </div>

    </div>
  )
}

export default Ilanlar;