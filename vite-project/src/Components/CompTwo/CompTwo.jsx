import '../App.css'
import Ff from '../../assets/Ff.png'
export default function CompTwo(){
    return(
        <>
       <div className="w-full min-h-screen bg-black flex justify-center items-center py-8 lg:py-0">
    <div className="w-full max-w-[1280px] min-h-[700px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between gap-12 lg:gap-0">
        
        <div className="w-full text-white space-y-4 lg:space-y-6">
            <p className='text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-bold text-center lg:text-left leading-tight lg:leading-normal'>
                Sleek dashboard for managing your media
            </p>
            <div className="space-y-3 text-center lg:text-left">
                <p className='text-lg sm:text-xl text-gray-300 leading-relaxed'>
                    A complete Object Explorer so that any of your team can use.
                </p>
                <p className='text-lg sm:text-xl text-gray-300 leading-relaxed'>
                    Drag and drop uploading, moving objects, and multiple object selection. 
                    As easy as working on your desktop.
                </p>
            </div>
        </div>


        <div className="w-full flex flex-col xl:flex-row gap-8 xl:gap-12">
            
    
            <div className="w-full xl:w-7/12 h-[400px] sm:h-[500px] xl:h-[482px] bg-[url('../../src/assets/SitePhoto.png')] bg-no-repeat bg-center rounded-xl"></div>
            
            <div className="w-full xl:w-5/12 flex flex-col gap-8 xl:gap-6">
                
                <div className="space-y-4">
                    <p className="text-2xl sm:text-3xl xl:text-[18px] font-semibold text-white">File previews</p>
                    <p className="text-lg sm:text-xl xl:text-[16px] text-gray-300 leading-relaxed">Preview any media type, including video and audio.</p>
                </div>

                <div className="space-y-6">
                    <div className="space-y-4">
                        <p className="text-xl sm:text-2xl xl:text-[18px] font-semibold text-white">Check out our example app</p>
                        <div className="w-full overflow-hidden rounded-lg">
                            <img 
                                src={Ff} 
                                alt="Example application preview" 
                                className="w-full h-auto object-cover"
                            />
                        </div>
                    </div>
                    
                    <div className="space-y-4">
                        <p className='text-white text-base sm:text-lg xl:text-[14px] font-medium'>nextjs-ts-user-management</p>
                        <button className='w-full sm:w-auto px-6 h-[40px] sm:h-[32px]  bg-bl text-white'>Deploy</button>
                    </div>
                </div>

            </div>

        </div>

    </div>
</div>
        </>
    )
}