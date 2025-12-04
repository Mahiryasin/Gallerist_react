import * as React from 'react';
import Stack from '@mui/material/Stack';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import StepConnector, { stepConnectorClasses } from '@mui/material/StepConnector';
import bgImage from "../assets/Gemini_Generated_Image_obb2llobb2llobb2.png" 

import HomeIcon from '@mui/icons-material/Home';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet'; // Hesap için yeni ikon
import PersonIcon from '@mui/icons-material/Person'; 
import LockIcon from '@mui/icons-material/Lock';

// Bileşenler
import Account from "./Account";
import Record  from "./Record"; 
import { Customer } from '../Redux-Toolkit/CustomerSlice';
import CustomerStep from './CustomerStep';
import UserStep from './UserStep';
import AddressStep from './Record';


const ColorlibConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: { top: 22 },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage: 'linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)',
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage: 'linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)',
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    height: 3, border: 0, backgroundColor: '#eaeaf0', borderRadius: 1,
  },
}));

const ColorlibStepIconRoot = styled('div')(({ theme, ownerState }) => ({
  backgroundColor: '#ccc', zIndex: 1, color: '#fff', width: 50, height: 50,
  display: 'flex', borderRadius: '50%', justifyContent: 'center', alignItems: 'center',
  ...(ownerState.active && {
    backgroundImage: 'linear-gradient( 136deg, rgb(242,113,33) 0%, rgb(233,64,87) 50%, rgb(138,35,135) 100%)',
    boxShadow: '0 4px 10px 0 rgba(0,0,0,.25)',
  }),
  ...(ownerState.completed && {
    backgroundImage: 'linear-gradient( 136deg, rgb(242,113,33) 0%, rgb(233,64,87) 50%, rgb(138,35,135) 100%)',
  }),
}));

function ColorlibStepIcon(props) {
  const icons = { 
      1: <LockIcon />,             
      2: <AccountBalanceWalletIcon />, 
      3: <HomeIcon />,            
      4: <PersonIcon />            
  };

  return (
    <ColorlibStepIconRoot ownerState={{ completed: props.completed, active: props.active }} className={props.className}>
      {icons[String(props.icon)]}
    </ColorlibStepIconRoot>
  );
}


const steps = ['Giriş Bilgileri', 'Hesap Bilgileri', 'Adres Bilgiler', 'Kişisel Bilgileri'];

export default function RegisterPage() {
  const [activeStep, setActiveStep] = React.useState(0);

  const handleNext = () => setActiveStep((prev) => prev + 1);

  const getStepContent = (step) => {
    switch (step) {
      case 0:
    
        return <UserStep onNext={handleNext} />;
      case 1:
     
        return <Account onNext={handleNext}/>
      case 2:
       
        return <AddressStep onNext={handleNext}  />
           
        
      case 3: 
      return <CustomerStep  onNext={handleNext} />
     

     
           
      default:
        return "Bilinmeyen Adım";
    }
  };

  return (
    <Stack 
      sx={{ 
        width: '100%', 
        padding: 2,
        backgroundImage: `url(${bgImage})`, 
        backgroundSize: 'cover', 
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        height: '160vh' 
      }} 
    >
      <Stepper 
        alternativeLabel 
        sx={{ marginTop: "50px" }} 
        activeStep={activeStep} 
        connector={<ColorlibConnector />}
      >
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel StepIconComponent={ColorlibStepIcon}>
                {/* Yazı rengini beyaz yaptım okunması için */}
                <span style={{color: 'white', fontWeight: 'bold'}}>{label}</span>
            </StepLabel>
          </Step>
        ))}
      </Stepper>
  
      <Box sx={{ mt: 5, display:'flex', justifyContent:'center' }}>
        {getStepContent(activeStep)}
      </Box>
    </Stack>
  );
}