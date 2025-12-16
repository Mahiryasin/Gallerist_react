import React, { useEffect, useState } from 'react'
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import StarBorder from '@mui/icons-material/StarBorder';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import { List } from '@mui/material';
import CheckList from './CheckList';
import { useDispatch } from 'react-redux';
import {none_cleaned, set_cleaned, set_min_tarih,set_max_tarih } from '../Redux-Toolkit/CustomerLoginSlice';
import { useSelector } from 'react-redux';

function List2() {

      const dispatch=useDispatch();

      const [open, setOpen] = React.useState(true);
       const cleaned=useSelector((store)=>store.CustomerLogin.cleaned);
    
      const [min_tarih,setmin_tarih]=useState(0);
      const [max_tarih,setmax_tarih]=useState(0);
      const handleClick = () => {
        setOpen(!open);
      };
      useEffect(()=>{
       dispatch(set_min_tarih(min_tarih));
       dispatch(set_max_tarih(max_tarih));
      },[min_tarih,max_tarih]);
       useEffect(()=>{
            if(cleaned){
              console.log(cleaned);
              setmin_tarih(0);
              setmax_tarih(0);
            }
          },[cleaned,dispatch])
  return (
    
      <List sx={{ display: 'block',borderBottom:"1px solid black" }}>
         <ListItemButton onClick={handleClick} sx={{p:"0"}} >
           
           <ListItemText primary="Yıl"  primaryTypographyProps={{
       sx: open
         ? { fontWeight: "bold", }
         : { fontWeight: "100"}
     }} />
           {open ? <ExpandLess /> : <ExpandMore />}
         </ListItemButton>
   
         <Collapse in={open} timeout="auto" unmountOnExit>
           <List component="div" disablePadding>
           <div className='input-div'>
             <input type='number' className='input-list' value={min_tarih} placeholder='Min' onChange={(e)=>setmin_tarih(e.target.value)}></input>
             <input type='number'  className='input-list' value={max_tarih} placeholder='Max' onChange={(e)=>setmax_tarih(e.target.value)}></input>
           </div>
           </List>
        
         </Collapse>
       </List>
  )
}

export default List2
