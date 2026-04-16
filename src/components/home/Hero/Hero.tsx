import Image from 'next/image';
import hero from '../../../../public/Hero.png';

export default function Hero() {
    return (
        <section className='bg-black px-[8%] lg:px-[10%] h-screen flex items-center '>
            <div className='mx-auto flex max-w-7xl flex-row items-center justify-center gap-0 lg:justify-between'>

                {/* Escritas na esquerda  */}
                <div className='w-1/2 lg:w-1/3'>
                    <div className='ml-[-25] relative'>   
                        <h1 className='Geist text-6xl font-bold leading-[1.05] text-white md:text-8xl lg:text-[10rem] whitespace-nowrap'>
                         NO PAIN
                        </h1>

                        <h1 className='Geist text-6xl font-bold leading-[1.05] text-white md:text-8xl lg:text-[10rem] whitespace-nowrap'>
                        NO GAIN
                        </h1>

                        <p className='Geist mt-7 font-semibold text-lm text-gray-400 md:text-base lg:text-lg'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Temporibus corrupti </p>
                    </div>

                    {/* Button */}
                    <div className='mt-8 flex flex-wrap items-center gap-4 ml-[-21]'>
                        <button className='Geist rounded-md bg-green-700 px-4 py-2 w-40 text-sm text-white transition-all duration-300 hover:opacity-30 md:px-6 md:py-3 md:text-base lg:text-lg'>
                            saiba mais
                        </button>

                        <button className='Geist rounded-md bg-gray-900 px-5 py-2 text-sm text-white opacity-90 md:px-7 md:py-3 md:text-base lg:text-lg w-40'>
                            Planos
                        </button>
                    </div>
                </div>

                {/* banner */}
                <div className='w-1/2 lg:w-2/3'>
                    <div className='hero-image'>
                        <Image 
                            src={hero}
                            alt='image banner'
                            className=' z-10 w-full'
                        />
                    </div>
                </div>
                
            </div>
        </section>
    )
}