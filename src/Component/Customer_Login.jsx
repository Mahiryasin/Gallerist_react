import React, { useEffect, useState } from 'react'
import "../Css/Customer_Login.css"
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import List_ from './List';
import CheckList from './CheckList';
import CarCard from './CarCard';
import { useDispatch, useSelector } from 'react-redux';
import { filter_car, GetAllCar, Max_price_car, min_price_car } from '../Redux-Toolkit/CustomerLoginSlice'; 
import List2 from './List2';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import { setvalue } from '../Redux-Toolkit/GalleristSlice';
import { set_currency } from '../Redux-Toolkit/CustomerLoginSlice';
import { set_cleaned } from '../Redux-Toolkit/CustomerLoginSlice';

function Customer_Login() {

  const [value, setValue] = React.useState(null);
  const handleChange = (event) => {
    setValue(event.target.value);
  };

  

 
  const min_tarih = useSelector((store) => store.CustomerLogin.min_tarih);
  const max_tarih = useSelector((store) => store.CustomerLogin.max_tarih);
  const min_fiyat = useSelector((store) => store.CustomerLogin.min_fiyat);
   const currency = useSelector((store) => store.CustomerLogin.currency);
  const max_fiyat = useSelector((store) => store.CustomerLogin.max_fiyat);
  const city = useSelector((store) => store.CustomerLogin.city);
  
  const [count, setcount] = useState(0);
  const dispatch = useDispatch();

  const user_id = useSelector((store) => store.Authentication.id);
  const token = useSelector((store) => store.Authentication.token);
  
  const carList = useSelector((store) => store.CustomerLogin.data);
  console.log(carList);
  const func=(value,setvalue)=>{
   setvalue(value);
  }

  useEffect(() => {
    if (user_id && token) {
    
      dispatch(GetAllCar({ user_id, token }));
    }
  }, [user_id, token, dispatch]); 
  
  useEffect(() => {
    if (carList && Array.isArray(carList)) {
        if(carList[0]==''){
          setcount(0);
        }
        else{
        setcount(carList.length);
        }
       
    }
  }, [carList]);

  

  const request_filter = () => {
      if(value=="max-fiyat"){
      dispatch(Max_price_car({user_id,token,currency}))
      console.log(carList);
      }
      else if(value=="min-fiyat"){
      dispatch(min_price_car({user_id,token,currency}));
      }
      else{
        console.log(currency);
        console.log(carList);

    dispatch(filter_car({ user_id, token, min_fiyat, min_tarih,     max_fiyat, max_tarih, city,currency }));

      }
      
  }

  return (
    <div className='Customer-Container'>
    
       <div>
        <div className='Header'>
        <p>CarNova</p>
        <ArrowForwardIosIcon/>
        <p>Araba Al</p>
        </div>
        <div className='Saled-Car-Container'>
        <form onSubmit={(e)=>{
         e.preventDefault();
          request_filter()
          }} className='Filter'>
      
<FormControl>
  <FormLabel id="demo-controlled-radio-buttons-group">Max-Min Fiyat</FormLabel>
  <RadioGroup
    aria-labelledby="demo-controlled-radio-buttons-group"
    name="controlled-radio-buttons-group"
    value={value}
    onChange={handleChange}
  >
    <FormControlLabel value="max-fiyat" control={<Radio />} label="Max Fiyat" />
    <FormControlLabel value="min-fiyat" control={<Radio />} label="Min Fiyat" />
    <FormControlLabel value="" control={<Radio />} label="Boş geçmek için tıklayın ." />
  </RadioGroup>

  <div style={{ marginTop: '15px', display: 'flex', flexDirection: 'column' }}>
      <label style={{ marginBottom: '5px', fontWeight: 'bold', fontSize: '14px', color: 'black' }}>Para Birimi</label>
      <select 
          value={currency} 
          onChange={(e) => dispatch(set_currency(e.target.value))}
          style={{
              padding: '8px',
              borderRadius: '10px',
              outline:"none",
              border: '1px solid #ccc',
              backgroundColor:"transparent",
              fontSize: '16px',
              cursor: 'pointer',
              width: '100%' 
          }}
      >
          <option value="TRY">TRY ₺</option>
          <option value="USD">USD $</option>
          <option value="EUR">EUR €</option>
      </select>
  </div>

</FormControl>
          <div className='filter-class'>
            <p>Filtrele</p>
            <p onClick={()=> dispatch(set_cleaned())
            }>Temizle</p>
          </div>
           <List_/>
           <List2/>
           
            <CheckList/>
          <button type='submit' className='filter-button' onClick={(e)=>{

          }}>Filtrele</button>
        </form>
        <div className='Car-Container'>
          <h2 style={{color:"white"}}>Satılık araba modelleri ve fiyatları</h2>
          <div className='count-div'>
            <p>{count}</p>
            <p style={{color:"white"}}>Araba Bulundu .</p>
          </div>
          
            <div className='Car-Card-Container'>

            {carList && carList.map((key,index)=>{
              return <CarCard key={index} car_info={key}  />
            })}

            </div>

        </div>
       
        </div>
    </div>
      
    </div>
  )
}

export default Customer_Login