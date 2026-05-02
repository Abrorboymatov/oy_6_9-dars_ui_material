import Uycha from '../assets/Uycha.png'
import Yashik from '../assets/Yashik.png'
import Sochiq from '../assets/Sochiq.png'
import Deraza from '../assets/Deraza.png'




export default function Footer() {
    



    return (
        <div className='bg-[#03344F] pt-[49px] pb-[89px] px-[32px] flex flex-col justify-between gap-2 md:flex-row md:px-[80px]'>
            <div className='flex flex-col gap-[34px]'>
                <h3 className='text-[#FFFFFF] text-[24px]'>Beauty Care</h3>
                <p className='text-[#FFFFFF] text-[16px]'>Do eiusmod tempor incididunt ut labore et <br />  dolore magna aliqua. Ut enim ad minim veniam,<br />  quis nostrud exercitation ullamco laboris.</p>
                <a className='text-[#FFFFFF] text-[24px]' href="">Follow Us</a>
            </div>
            <div className='flex flex-col gap-2'>
                <h3 className='text-[#FFFFFF] text-[24px]'>Instagram Shop</h3>
                <div className='grid grid-cols-2  gap-2 md:grid-cols-4'>
                    <img src={Uycha} alt="" />
                    <img src={Yashik} alt="" />
                    <img src={Sochiq} alt="" />
                    <img src={Deraza} alt="" />
                </div>
            </div>
        </div>
    )
}