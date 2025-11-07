import '../App.css'
import Wifi from '../../assets/Wifi.png'
import Au from '../../assets/Au.png'
export default function CompThree(){
    return(
        <>
        <div className="w-full min-h-[595px] bg-black flex justify-center items-center py-8">
    <div className="w-full max-w-[1120px] h-auto min-h-[511px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row justify-between gap-8 lg:gap-0">
        
        <div className="w-full lg:w-[429px] h-auto lg:h-[464px] flex flex-col justify-between gap-8 lg:gap-0">
            <div className="w-full h-auto lg:h-[180px] flex flex-col justify-between text-white gap-4 lg:gap-0">
                <p className='text-2xl sm:text-3xl lg:text-[36px] leading-tight'>Simple and convenient APIs</p>
                <p className='text-sm sm:text-[14px]'>Built from the ground-up for interoperable authentication.</p>
                <p className='text-sm sm:text-[14px]'>Fast and easy to implement using our powerful library clients. Asset optimization and image transformation coming soon!</p>
            </div>
            
            <div className="w-full h-auto lg:h-[190px] flex flex-col sm:flex-row justify-between gap-6 sm:gap-4 lg:gap-0">
                <div className='w-full sm:w-[192px] h-auto lg:h-[190px] flex flex-col justify-between text-white gap-4 lg:gap-0'>
                    <img className='w-[21px] h-[21px]' src={Wifi} alt="" />
                    <p className='text-base sm:text-lg lg:text-[18px]'>CDN integration</p>
                    <p className='text-sm sm:text-[14px]'>Serve from the edge to reduce latency.</p>
                    <button className='w-[97px] h-[20px] text-[12px] bg-bl-two text-bl'>Comimg soon</button>
                </div>
                
                <div className='w-full sm:w-[192px] h-auto lg:h-[190px] flex flex-col justify-between text-white gap-4 lg:gap-0'>
                    <img className='w-[21px] h-[21px]' src={Au} alt="" />
                    <p className='text-base sm:text-lg lg:text-[18px]'>Auto transformation & optimisation</p>
                    <p className='text-sm sm:text-[14px]'>Resize and compress your media before you serve it.</p>
                    <button className='w-[97px] h-[20px] text-[12px] bg-bl-two text-bl'>Comimg soon</button>
                </div>
            </div>
        </div>

        <div className="w-full lg:w-[528px] h-[300px] sm:h-[400px] lg:h-[416px] bg-[url('../../src/assets/CodePhoto.png')] bg-no-repeat bg-cover bg-center rounded-lg"></div>

    </div>
</div>
        </>
    )
}