import React, { useEffect, useState } from 'react'
import "../Css/Address_info.css"
import { useDispatch, useSelector } from 'react-redux'
import { Get_All_Address } from '../Redux-Toolkit/All_AddressSlice';
import Address_info_details from './Address_info_details';


function Address_info() {
    const dispatch=useDispatch();
    const isLogin=useSelector((store)=>store.Authentication.isLogin);
    const [array,setarray]=useState([]);
     const user_id=useSelector((store)=>{
         return store.Authentication.id;
      });
        const token=useSelector((store)=>{
         return store.Authentication.token;
      });
    const data=useSelector((store)=>{
         return store.All_Address.data;
      });
    
    const Load_Address=()=>{
     if(isLogin){
          dispatch(Get_All_Address({user_id,token}));
         
     }
    
    }
    useEffect(()=>{
    Load_Address();
    },[])

    useEffect(()=>{
         let copy_array=[
        ["şehir",data.city],
        ["ilçe",data.district],
        ["mahalle",data.neighborhood],
        ["adres",data.address]
     ];
     setarray(copy_array);
    },[data])
    
    
    
  return (
    
    <div className='Address_info_container'>
      <div className='Address_info_sub_container'>
       <p>ADRES BİLGİLERİM</p>
      {array && array.map(([key,value],index)=>{
         return   <Address_info_details key={index} address_info={key} text={value}/>
      })}
      </div>
    </div>
  )
}

export default Address_info
