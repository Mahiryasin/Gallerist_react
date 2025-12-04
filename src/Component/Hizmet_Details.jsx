import React from 'react'
import "../Css/Hizmet_Details.css"
function Hizmet_Details({props}) {
    const {id,icon,Title,message}=props;
   
  return (
    <div className='Hizmet-Details'>
      <div className='circle'>
       {icon}
      </div>
      <h3>{Title}</h3>
      <p>{message}</p>
    </div>
  )
}

export default Hizmet_Details
