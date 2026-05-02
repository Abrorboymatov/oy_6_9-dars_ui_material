import Yuk from '../assets/Yuk.svg'
import yigir from '../assets/yigir.svg'
import pit from '../assets/pit.svg'


export default function Free() {
    


    return (

        <div className="px-[32px] py-[50px] gap-4 bg-[#F2F5FF] grid grid-cols-1 justify-between md:grid-cols-3 md:gap-4 md:px-[80px]">
           <div className='flex gap-[27px] items-center'>
             <div><img src={Yuk} alt="" /></div>
            <div className='flex flex-col gap-1 '>
                <h3 className='text-[#333333] text-[24px]'>Free Delivery</h3>
                <p className='text-[#000000] text-[16px]'>Lorem ipsum dolor sit amet.</p>
            </div>
           </div>
            <div className='flex gap-[27px] items-center'>
             <div><img src={yigir} alt="" /></div>
            <div className='flex flex-col gap-1 '>
                <h3 className='text-[#333333] text-[24px]'>Free Delivery</h3>
                <p className='text-[#000000] text-[16px]'>Lorem ipsum dolor sit amet.</p>
            </div>
           </div>
            <div className='flex gap-[27px] items-center'>
             <div><img src={pit} alt="" /></div>
            <div className='flex flex-col gap-1 '>
                <h3 className='text-[#333333] text-[24px]'>Free Delivery</h3>
                <p className='text-[#000000] text-[16px]'>Lorem ipsum dolor sit amet.</p>
            </div>
           </div>
        </div>
    )
}