import React from 'react'
import { TextField } from '@mui/material'
import "../Css/Address_info_details.css"

function Address_info_details({address_info,text}) {
  return (
    <div className='Address_info-mapper'>
      <span>{address_info}</span>
      <TextField sx={{width:"400px"}} 
          id="outlined-read-only-input"
          value={text}
          slotProps={{
            input: {
              readOnly: true,
            },
          }}
        />
    </div>
  )
}

export default Address_info_details
