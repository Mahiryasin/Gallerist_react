import React, { useEffect, useState } from 'react';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import { useDispatch } from 'react-redux';
import { set_city } from '../Redux-Toolkit/CustomerLoginSlice';

function CheckList() {
  const iller = [
    'Adana','Adıyaman','Afyonkarahisar','Ağrı','Amasya','Ankara','Antalya','Artvin','Aydın',
    'Balıkesir','Bilecik','Bingöl','Bitlis','Bolu','Burdur','Bursa',
    'Çanakkale','Çankırı','Çorum',
    'Denizli','Diyarbakır','Edirne','Elazığ','Erzincan','Erzurum','Eskişehir',
    'Gaziantep','Giresun','Gümüşhane',
    'Hakkari','Hatay',
    'Isparta','Mersin','İstanbul','İzmir',
    'Kars','Kastamonu','Kayseri','Kırklareli','Kırşehir','Kocaeli','Konya','Kütahya',
    'Malatya','Manisa','Kahramanmaraş','Mardin','Muğla','Muş',
    'Nevşehir','Niğde','Ordu','Rize','Sakarya','Samsun','Siirt','Sinop','Sivas',
    'Tekirdağ','Tokat','Trabzon','Tunceli',
    'Şanlıurfa','Uşak','Van','Yozgat','Zonguldak',
    'Aksaray','Bayburt','Karaman','Kırıkkale','Batman','Şırnak','Bartın','Ardahan','Iğdır','Yalova','Karabük','Kilis','Osmaniye','Düzce'
  ];

  const [open, setOpen] = React.useState(false);
  const [value,setvalue]=useState('');
  const dispatch=useDispatch();
  const handleClick = () => setOpen(!open);
   useEffect(()=>{
  dispatch(set_city(value));
   },[value])
  return (
    <List sx={{ width: "100%", borderBottom: '1px solid black', display: "block" }}>
      <ListItemButton onClick={handleClick} sx={{ p: 0 }}>
        <ListItemText 
          primary="Şehir" 
          primaryTypographyProps={{
       sx: open
         ? { fontWeight: "bold", }
         : { fontWeight: "100"}
     }}
        />
        {open ? <ExpandLess /> : <ExpandMore />}
      </ListItemButton>

      <Collapse in={open} timeout="auto" unmountOnExit>
        <List component="div" disablePadding sx={{ p: 1 }}>
          <ListItemButton sx={{ p: 0 }}>
            <select value={value} onChange={(e)=>{
              setvalue(e.target.value)
            }}
              style={{ 
                width: '100%', 
                backgroundColor: "transparent", 
                outline: "none", 
                height: "35px",
                borderRadius: "10px",
                padding: "0",
                color: "white" 
              }}
            >
              {iller.map((il) => (
                <option style={{color:"black"}} key={il} value={il}>
                  {il}
                </option>
              ))}
            </select>
          </ListItemButton>
        </List>
      </Collapse>
    </List>
  );
}

export default CheckList;
