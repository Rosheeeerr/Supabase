import '../App.css'
import Nav from '../Nav/Nav'
import Storage from './CompOne_img/Frame (4).png'
import Fitka from './CompOne_img/Frame (5).png'
import One from '../../assets/FraOne.png'
import Two from '../../assets/FraTwo.png'
import Three from '../../assets/FraThree.png'
export default function CompOne(){
    return(
        <>
      <div className='w-full min-h-screen bg-black'>
    <Nav />
    
    <div className="w-full min-h-[700px] py-8 lg:py-0 flex flex-col justify-between gap-8 lg:gap-0">
        
        
        <div className="w-full max-w-[1165px] h-auto lg:h-[461px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row justify-between items-center lg:items-start gap-8 lg:gap-0">
            
           
            <div className='w-full lg:w-[566px] h-auto lg:h-[461px] flex flex-col justify-between gap-6 lg:gap-0'>
                
                <div className='w-full lg:w-[467px] h-[44px] flex justify-center lg:justify-start'>
                    <img src={Storage} alt="Storage" className="h-8 lg:h-11 w-auto" />
                </div>
                
               
                <div className='w-full h-auto lg:h-[176px]'>
                    <p className='text-2xl sm:text-3xl md:text-4xl lg:text-[48px] text-white font-bold leading-tight lg:leading-normal text-center lg:text-left'>
                        Store and serve any type of digital content
                    </p>
                </div>
                
               
                <div className="w-full lg:w-[467px] h-auto lg:h-[128px] flex flex-col justify-between gap-4 lg:gap-0">
                    <p className='text-sm sm:text-[14px] text-white text-center lg:text-left leading-relaxed'>
                        An open source Object store service with unlimited scalability, for any file type.
                    </p>
                    <p className='text-sm sm:text-[14px] text-white text-center lg:text-left leading-relaxed'>
                        With custom policies and permissions that are familiar and easy to implement.
                    </p>
                </div>
                
                
                <div className="w-full h-[38px] flex justify-center lg:justify-end">
                    <div className='w-full lg:w-[467px] h-[38px] flex justify-center lg:justify-start'>
                        <button className='w-full sm:w-[133px] h-[38px] bg-mint-500 text-white text-[12px] hover:bg-mint-600 transition-colors duration-200 rounded'>
                            Start a project
                        </button>
                    </div>
                </div>
            </div>

           
            <div className="w-full lg:w-[560px] h-auto lg:h-[461px] flex justify-center">
                <img 
                    src={Fitka} 
                    alt="Fitka" 
                    className="w-full max-w-[560px] h-auto object-contain"
                />
            </div>

        </div>

       
        <div className="w-full h-auto lg:h-[192px] flex justify-center">
            <div className="w-full max-w-[1120px] h-auto lg:h-[192px] px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between gap-8 sm:gap-4 lg:gap-0">
                
                
                <div className="w-full sm:w-[280px] h-auto lg:h-full text-white text-base sm:text-[18px] flex flex-col items-center sm:items-start gap-4 lg:gap-0 lg:justify-between">
                    <img src={One} alt="Interoperable" className="h-6 w-auto" />
                    <p className="font-semibold text-center sm:text-left">Interoperable</p>
                    <p className="text-sm sm:text-[16px] text-center sm:text-left leading-relaxed">
                        Integrates well with the rest of Supabase ecosystem, including Auth and Postgres.
                    </p>
                </div>
                
                
                <div className="w-full sm:w-[280px] h-auto lg:h-full text-white text-base sm:text-[18px] flex flex-col items-center sm:items-start gap-4 lg:gap-0 lg:justify-between">
                    <img className='w-6 h-6' src={Two} alt="Lightning fast" />
                    <p className="font-semibold text-center sm:text-left">Lightning fast</p>
                    <p className="text-sm sm:text-[16px] text-center sm:text-left leading-relaxed">
                        Thin API server layer that leverages Postgres' permissions and performance.
                    </p>
                </div>
                
            
                <div className="w-full sm:w-[280px] h-auto lg:h-full text-white text-base sm:text-[18px] flex flex-col items-center sm:items-start gap-4 lg:gap-0 lg:justify-between">
                    <img className='w-6 h-6' src={Three} alt="Dependable" />
                    <p className="font-semibold text-center sm:text-left">Dependable</p>
                    <p className="text-sm sm:text-[16px] text-center sm:text-left leading-relaxed">
                        Enterprise-level scalability and durability.
                    </p>
                </div>

            </div>
        </div>

    </div>
</div>
        </>
    )
}