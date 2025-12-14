import React, { useEffect, useState } from 'react'
import "../Css/Address_info.css"
import { useDispatch, useSelector } from 'react-redux'
import { Get_Customer_Account_info } from '../Redux-Toolkit/Account_CustomerSlice';
import Address_info_details from './Address_info_details';



function Account_info() {
   const dispatch=useDispatch();
    const isLogin=useSelector((store)=>store.Authentication.isLogin);
    const [array,setarray]=useState([]);
     const user_id=useSelector((store)=>{
         return store.Authentication.id;
      });
      console.log(user_id);
        const token=useSelector((store)=>{
         return store.Authentication.token;
      });
      const data=useSelector((store)=>{
         return store.Customer_Address_info.data;
      });
      const Load_Address=()=>{
       if(isLogin){
            dispatch(Get_Customer_Account_info({user_id,token}));
           
       }
      
      }
      useEffect(()=>{
      Load_Address();
      },[])

      useEffect(() => {
        console.log(data);
    
        let copy_array = [
            ["Ad", data.firstName],
            ["Soyad", data.lastName],
            ["T.C. Kimlik No", data.tckn],
            ["Doğum Tarihi", data.birthOfDate],
            ["Hesap No", data.accountNo],
            ["IBAN", data.iban],
            ["Bakiye", data.amount],
            ["Para Birimi", data.currencyCode]
        ];
        setarray(copy_array);

    }
, [data]);
    
  
  return (
    
    <div className='Address_info_container'>
      <div className='Address_info_sub_container'>
        <p>HESAP BİLGİLERİM</p>
        
        {array && array.map(([keyframes,value],index)=>{
            return <Address_info_details key={index} address_info={keyframes} text={value}/>

        })};
      
      </div>
    </div>
  )
}


export default Account_info
