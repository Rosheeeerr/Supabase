import '../App.css'
import icons from '../../assets/icons.png'
export default function Footer(){
    return(
        <>
        <div className="w-full min-h-[500px] bg-black flex justify-center py-8">
    <div className="w-full max-w-[90%] h-auto min-h-[400px] flex flex-col justify-between gap-8 lg:gap-0">

        <div className="w-full h-auto lg:h-[208px] flex flex-col lg:flex-row justify-between gap-8 lg:gap-0">
            <div className="w-full lg:w-[352px] h-[200px] lg:h-[208px]  bg-[url('../../src/assets/Socials.png')] bg-no-repeat bg-cover rounded-lg"></div>
            <div className="w-full lg:w-[736px] h-auto lg:h-[208px] grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-0">

                <div className="w-full h-full text-[14px] flex flex-col justify-between text-white gap-2">
                    <p className='text-gray-500'>Product</p>
                    <p>Database</p>
                    <p>Authentication</p>
                    <p>Storage</p>
                    <p>Functions</p>
                    <p>Coming soon</p>
                    <p>Pricing</p>
                </div>

                <div className="w-full h-full text-[14px] flex flex-col justify-between text-white gap-2">
                    <p className='text-gray-500'>Resources</p>
                    <p>Support</p>
                    <p>Case Studies</p>
                    <p>System Status</p>
                    <p>Terms of service</p>
                </div>

                <div className="w-full h-full text-[14px] flex flex-col justify-between text-white gap-2">
                    <p className='text-gray-500'>Developers</p>
                    <p>Documentation</p>
                    <p>API Reference</p>
                    <p>Guides</p>
                </div>

                <div className="w-full h-full text-[14px] flex flex-col justify-between text-white gap-2">
                    <p className='text-gray-500'>Company</p>
                    <p>Blog</p>
                    <p>Open Source</p>
                    <p>Humans.txt</p>
                    <p>Lawyers.txt</p>
                </div>

            </div>
        </div>

        <div className="w-full h-auto lg:h-[75px] border-t-2 border-gray-500 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0 pt-4 lg:pt-0">
            <p className='text-gray-500'>© Supabase Inc</p>
            <img src={icons} alt="" className="w-auto h-6" />
        </div>

    </div>
</div>
        </>
    )
}