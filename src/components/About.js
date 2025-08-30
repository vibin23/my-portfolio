import AboutImg from '../assets/about.png';

export default function About () {
    const config  = {
        line1: 'I’m Vibin, a full stack developer from Mangaluru, Karnataka. I hold a BCA from SDM College of Business Management and an MCA from St. Joseph Engineering College (2024). Skilled in React.js, HTML, CSS, Node.js, Express.js, MySQL, MongoDB, and Postman API, I’ve built a strong foundation through academic projects and personal learning. I enjoy solving problems, working in teams, and creating user-friendly web applications. Currently, I’m seeking an entry-level development role to apply my skills and grow as a developer.',
    }

    return (
        <section className='flex flex-col md:flex-row bg-secondary px-5' id='about'>
            {/* Left image */}
            <div className='py-5 md:w-1/2 flex justify-center'>
                <img 
                    src={AboutImg} 
                    alt="About Vibin"
                    className="rounded-2xl shadow-lg transform transition duration-500 hover:scale-105 hover:shadow-2xl"
                />
            </div>

            {/* Right text with hover effect */}
            <div className='md:w-1/2 flex justify-center'>
                <div className='flex flex-col justify-center text-white'>
                    <h1 className='text-4xl border-b-4 border-primary mb-5 w-[170px] font-bold 
                        transition duration-300 transform hover:scale-110 hover:text-primary'>
                        About Me
                    </h1>
                    <p className='text-sm pb-5 transition duration-300 hover:text-primary hover:scale-105'>
                        {config.line1}
                    </p>
                </div>
            </div>
        </section>
    )
}
