import ResumeImg from '../assets/resume.jpg';

export default function Resume () {
    const config = {
        link: '/Vibin_Resume._page-0001.jpg'  
    }

    return (
        <section id='resume' className='flex flex-col md:flex-row bg-secondary px-5'>
      
            <div className='py-5 md:w-1/2 flex justify-center md:justify-end'>
                <img 
                    className='w-[300px] rounded-2xl shadow-lg transform transition duration-500 hover:scale-105 hover:shadow-2xl' 
                    src={ResumeImg} 
                    alt="Resume"
                />
            </div>

            {/* Text content */}
            <div className='md:w-1/2 flex justify-center'>
                <div className='flex flex-col justify-center text-white'>
                    <h1 className='text-4xl border-b-4 border-primary mb-5 w-[140px] font-bold 
                        transition duration-300 transform hover:text-secondary hover:scale-105'>
                        Resume
                    </h1>

                    <p className='pb-5'>
                        You can view my resume <a className='btn ml-2' href={config.link} download>Download</a>
                    </p>
                </div>
            </div>
        </section>
    )
}
