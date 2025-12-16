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
import { useDispatch, useSelector } from 'react-redux';
import { none_cleaned, set_cleaned, set_max_fiyat, set_min_fiyat } from '../Redux-Toolkit/CustomerLoginSlice';

function List_() {

      const dispatch=useDispatch();
      const [open, setOpen] = React.useState(true);
     const cleaned=useSelector((store)=>store.CustomerLogin.cleaned);
      const [min_fiyat,setmin_fiyat]=useState(0);
      const [max_fiyat,setmax_fiyat]=useState(0);
      console.log(cleaned);
      const handleClick = () => {
        setOpen(!open);
      };
      useEffect(()=>{
      dispatch(set_min_fiyat(min_fiyat));
      dispatch(set_max_fiyat(max_fiyat));
      },[min_fiyat,max_fiyat,dispatch])
    useEffect(()=>{
      if(cleaned){
        console.log(cleaned);
        setmax_fiyat(0);
        setmin_fiyat(0);
        dispatch(none_cleaned());
      }
    },[cleaned,dispatch])
  return (
    
      <List sx={{ display: 'block',borderBottom:"1px solid black" }}>
         <ListItemButton onClick={handleClick} sx={{p:"0"}} >
           
           <ListItemText primary="Fiyat" primaryTypographyProps={{
       sx: open
         ? { fontWeight: "bold", }
         : { fontWeight: "100"}
     }} />
           {open ? <ExpandLess /> : <ExpandMore />}
         </ListItemButton>
   
         <Collapse in={open} timeout="auto" unmountOnExit>
           <List component="div" disablePadding>
           <div className='input-div'>
             <input type='number'  className='input-list' value={min_fiyat} placeholder='Min' onChange={(e)=>setmin_fiyat(e.target.value)}></input>
             <input type='number'  className='input-list' value={max_fiyat} placeholder='Max' onChange={(e)=>setmax_fiyat(e.target.value)}></input>
           </div>
           </List>
        
         </Collapse>
       </List>
  )
}

export default List_
