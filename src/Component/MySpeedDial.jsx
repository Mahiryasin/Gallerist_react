import React, { useState } from "react";
import SpeedDial from "@mui/material/SpeedDial";
import SpeedDialIcon from "@mui/material/SpeedDialIcon";
import SpeedDialAction from "@mui/material/SpeedDialAction";
import FileCopyIcon from "@mui/icons-material/FileCopyOutlined";
import SaveIcon from "@mui/icons-material/Save";
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';


const actions = [
  { icon: <FileCopyIcon />, name: "SSS" },
  { icon: <SaveIcon />, name: "Hakkımızda" },
  { icon:<LocalPhoneIcon/> , name: "İletişim" },
];

export default function MySpeedDial() {
  const [open, setOpen] = useState(false);

  return (
    <SpeedDial
      ariaLabel="speed dial"
      sx={{
        position: "fixed",
        bottom: 20,
        right: 20,
      }}
      icon={<SpeedDialIcon />}
      FabProps={{
        sx: {
          backgroundColor: "white",
          color: "black",
          "&:hover": {
            backgroundColor: "#f0f0f0",
          },
        },
      }}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      open={open}
    >
      {actions.map((action) => (
        <SpeedDialAction
          key={action.name}
          icon={action.icon}
         slotProps={{ 
       tooltip: {
      title: action.name,
      placement: "left",
      open:true,
      sx:{ color: "black",
      bgcolor: "white",
      border: "1px solid #ccc"}
    },
  }}

          sx={{
            color: "black",
          }}
          onClick={() => setOpen(false)}
        />
    
      ))}
    </SpeedDial>
  );
}
