import Ovqat from '../assets/Ovqat.png'
import Tushak from '../assets/Tushak.png'
import Rangli from '../assets/Rangli.png'

import { Button, Card } from '@mui/material'



export default function Browsee() {
    

    return (
        <Card>
               <div className='flex flex-col items-center justify-center pt-[60px] pb-[50px] gap-[20px]'>

                <h3 className='text-[#333333] text-[32px]'>Browse The Range</h3>
                <p className='text-[#666666] text-[20px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
               </div>

               <div className='grid grid-cols-1 gap-4 pb-[60px] justify-center items-center px-[32px] md:grid-cols-3 md:px-[80px]'>
                   <div className="flex flex-col justify-center items-center gap-[30px] transition-all duration-300 ease-in-out cursor-pointer hover:-translate-y-4 hover:shadow-xl active:scale-95">
                   
                     <img src={Ovqat} alt="" /> 
                      <h4 className='text-[#333333] text-[24px]'>Dining</h4></div>
                   <div className="flex flex-col justify-center items-center gap-[30px] transition-all duration-300 ease-in-out cursor-pointer hover:-translate-y-4 hover:shadow-xl active:scale-95">
                    
                     <img src={Tushak} alt="" /> 
                      <h4 className='text-[#333333] text-[24px]'>Living</h4> </div>
                   <div className="flex flex-col justify-center items-center gap-[30px]  transition-all duration-300 ease-in-out cursor-pointer hover:-translate-y-4 hover:shadow-xl active:scale-95">
                     <img src={Rangli} alt="" />
                      <h4 className='text-[#333333] text-[24px]'>Bedroom</h4>
                     
                      </div>
               </div>
        </Card>
    )
}