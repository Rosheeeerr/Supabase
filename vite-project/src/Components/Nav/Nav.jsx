import '../App.css'
import Logo from './NavImg/Rectangle.png'
export default function Nav(){
    return(
        <>
        <div className="w-full h-16">
    <div className="w-full max-w-[1120px] h-16 mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        
        <div className='w-full sm:w-auto h-16 flex justify-between sm:justify-start items-center gap-4 sm:gap-6 lg:gap-8'>
            <img src={Logo} alt="Logo" className="h-6 sm:h-8 w-auto" />
            
            <div className='hidden sm:flex justify-between items-center gap-4 lg:gap-6 xl:gap-8'>
                <a className='text-white text-[14px] hover:text-gray-300 transition-colors whitespace-nowrap' href="">Product</a>
                <a className='text-white text-[14px] hover:text-gray-300 transition-colors whitespace-nowrap' href="">Developers</a>
                <a className='text-white text-[14px] hover:text-gray-300 transition-colors whitespace-nowrap' href="">Beta</a>
                <a className='text-white text-[14px] hover:text-gray-300 transition-colors whitespace-nowrap' href="">Pricing</a>
            </div>
        </div>

        <div className='hidden sm:flex justify-between items-center gap-4 lg:gap-6'>
            <button className='w-[128px] h-[30px] bg-mint-500 text-white text-[12px] font-bold hover:bg-mint-600 transition-colors whitespace-nowrap'>Start your project</button>
            <button className='text-white text-[14px] font-bold hover:text-gray-300 transition-colors whitespace-nowrap'> Sign in</button>
        </div>

        <button className="sm:hidden flex flex-col justify-center items-center w-6 h-6 space-y-1">
            <span className="block w-5 h-0.5 bg-white"></span>
            <span className="block w-5 h-0.5 bg-white"></span>
            <span className="block w-5 h-0.5 bg-white"></span>
        </button>

    </div>
</div>
        </>
    )
}