import Gul from '../assets/Gul.png'
import { Button, Card } from '@mui/material'


export default function Main() {
    



    return (
        

        <Card sx={{ p: 4,display: 'flex',justifyContent: 'space-between',alignItems: 'center',backgroundImage: `url(${Gul})`,backgroundSize: 'cover',   
    backgroundPosition: 'center',   
    backgroundRepeat: 'no-repeat',  
    minHeight: '749px',paddingX: {md: '80px'}   }}>
               <h3></h3>
      <div className='flex flex-col gap-[20px] bg-[#DFE9F4] p-[40px] rounded-[10px] '>
        <h3 className='text-[#333333] text-[16px] '>New Arrival</h3>
        <h1 className='text-[#054C73] text-[26px] md:text-[52px]'>Discover Our <br />  New Collection</h1>
        <p className='text-[#333333] text-[18px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut <br /> elit tellus, luctus nec ullamcorper mattis.</p>
        <Button variant='contained' sx={{maxWidth: '229px',borderRadius: '50px'}}>
          BUY
        </Button> 
      </div>
      
        </Card>
    
    )
}