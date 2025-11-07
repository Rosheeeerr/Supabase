import '../App.css'
export default function CompFour(){
    return(
        <>
        <div className="w-full min-h-[595px] bg-black flex justify-center items-center py-8">
    <div className="w-full max-w-[1120px] h-auto min-h-[511px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-0">

        <div className="w-full lg:w-[429px] h-auto lg:h-[464px] flex flex-col justify-">
            <div className="w-full h-auto lg:h-[325px] flex flex-col justify-between text-white gap-6 lg:gap-0">
                <p className='text-2xl sm:text-3xl lg:text-[36px] leading-tight'>Integrates natively with Supabase Auth</p>
                <p className='text-sm sm:text-[14px]'>Using Postgres Row Level Security to create Object access rules.</p>
                <p className='text-sm sm:text-[14px]'>Storage Authorization is built around Postgres so that you can use any combination of SQL, Postgres functions, and even your own metadata to write policies.</p>
                <button className='w-full sm:w-[205px] h-[36px] bg-gray-600 text-white mt-4 lg:mt-0'>Expore documentation</button>
            </div>
        </div>

        <div className="w-full lg:w-[528px] h-[300px] sm:h-[350px] lg:h-[416px] bg-[url('../../src/assets/TwoCode.png')] bg-no-repeat bg-center rounded-lg"></div>

    </div>
</div>
        </>
    )
}