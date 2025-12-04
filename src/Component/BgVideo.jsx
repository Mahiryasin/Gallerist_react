import React from 'react'
import "../Css/video.css"
import Menu from './Menu'
import "@fontsource/pacifico/400.css"
function BgVideo() {
 return (
    
    <div className='video'>
    <div className='BgOverlay'>
    <Menu/>
    </div>
      <video autoPlay loop muted playsInline id="bgVideo">
        <source src="/video/Gallerist.mp4" type='video/mp4'></source>
      </video>
    </div>
  )
}

export default BgVideo
