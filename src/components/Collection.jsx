import soat from '../assets/soat.png'
import shkaf from '../assets/shkaf.png'
import qora from '../assets/qora.png'

import { Button, Card } from '@mui/material'



export default function Collection() {
    

    return (
        <Card>
               <div className='flex flex-col items-center justify-center pt-[60px] pb-[50px] gap-[20px]'>

                <h3 className='text-[#333333] text-[32px]'>Inspiration Collection</h3>
                <p className='text-[#666666] text-[20px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
               </div>

               <div className='grid grid-cols-1 gap-4 pb-[60px] justify-center items-center px-[32px] md:grid-cols-3 md:px-[80px]'>
                   <div className="transition-all duration-300 ease-in-out cursor-pointer hover:-translate-y-4 hover:shadow-xl active:scale-95"> <img src={soat} alt="" /> </div>
                   <div className="transition-all duration-300 ease-in-out cursor-pointer hover:-translate-y-4 hover:shadow-xl active:scale-95"> <img src={shkaf} alt="" /> </div>
                   <div className="transition-all duration-300 ease-in-out cursor-pointer hover:-translate-y-4 hover:shadow-xl active:scale-95"> <img src={qora} alt="" /> </div>
               </div>
        </Card>
    )
}