import React from 'react'
import "../Css/Hizmetler.css"
import AddModeratorIcon from '@mui/icons-material/AddModerator';
import PriceCheckIcon from '@mui/icons-material/PriceCheck';
import ReplyAllIcon from '@mui/icons-material/ReplyAll';
import Hizmet_Details from './Hizmet_Details';




function Hizmetler() {

    const data=[
        {
            id:1,
            icon:<AddModeratorIcon/>,
            Title:"Expertiz Garantisi",
            message:"Listelenen tüm araçlar bağımsız expertiz onaylıdır ."

        },{
            id:2,
            icon:<PriceCheckIcon/>,
            Title:"Para Güvencesi",
            message:"Alıcı ve satıcı arasında mutlak para güvencesi ."
           
        },
        {
            id:3,
            icon:<ReplyAllIcon/>,
            Title:"İade Hakkı",
            message:"14 gün içerisinde koşulsuz iade hakkı sunuyoruz ."
           
        }
    ]
  return (
    <div id='go_hizmet' className='hizmet'>
    <h1>Neden CarNova ?</h1>
    <p id='description'>Size en iyi araç alım satım deneyimini sunmak için buradayız</p>
    <div className='menu-list'>
            {data && data.map((key)=>{
             return   <Hizmet_Details key={key.id} props={key}/>

            })}
    </div>
      
    </div>
  )
}

export default Hizmetler
