import Negr from '../assets/Negr.png'
import shah from '../assets/shah.png'
import kaktus from '../assets/kaktus.png'


import { Button, Card } from '@mui/material'



export default function Works() {
    

    return (
        <Card>
               <div className='flex flex-col items-center justify-center pt-[60px] pb-[50px] gap-[20px]'>

                <h3 className='text-[#333333] text-[32px]'>How It Works</h3>
                <p className='text-[#666666] text-[20px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
               </div>

               <div className='grid grid-cols-1 gap-4 pb-[60px] justify-center items-center px-[32px] md:grid-cols-3 md:px-[80px]'>
                   <div className="flex flex-col justify-center items-center gap-[10px] transition-all duration-300 ease-in-out cursor-pointer hover:-translate-y-4 hover:shadow-xl active:scale-95"> 
                    <img src={Negr} alt="" /> 
                     <h4 className='text-[#333333] text-[24px]'>Purchase Securely</h4>
                      <p  className='text-[#2B324C] text-[18px]'>Lorem ipsum dolor sit amet, consectetur <br /> adipiscing elit.</p>
                    </div>
                   <div className="flex flex-col justify-center items-center gap-[10px] transition-all duration-300 ease-in-out cursor-pointer hover:-translate-y-4 hover:shadow-xl active:scale-95">
                     <img src={shah} alt="" /> 
                      <h4 className='text-[#333333] text-[24px] pt-[20px]'>Ships From Warehouse</h4>
                       <p className='text-[#2B324C] text-[18px]'>Lorem ipsum dolor sit amet, consectetur <br /> adipiscing elit.</p>
                     </div>
                   <div className="flex flex-col justify-center items-center gap-[10px] transition-all duration-300 ease-in-out cursor-pointer hover:-translate-y-4 hover:shadow-xl active:scale-95">
                     <img src={kaktus} alt="" /> 
                      <h4 className='text-[#333333] text-[24px] pt-[20px]'>Style Your Room</h4>
                      <p className='text-[#2B324C] text-[18px] flex justify-center'>Lorem ipsum dolor sit amet, consectetur <br /> adipiscing elit.</p>
                     </div>
               </div>
        </Card>
    )
}