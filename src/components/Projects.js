import websiteImg1 from '../assets/ecommerce-websites.jpg';
import websiteImg2 from '../assets/food-ecommerce.jpg';
import websiteImg3 from '../assets/cargo.jpg';

export default function Projects() {
    const config = {
        projects: [
            {
                image: websiteImg1,
                description: 'Laundry Hub. A Laundry service handling website developed using MERN Stack',
                link: 'https://github.com/vibin23/laundry'
            },
            {
                image: websiteImg2,
                description: 'Chef Connect. A food ordering website built with MERN stack',
                link: 'https://github.com/vibin23/chef-connect'
            },
            {
                image: websiteImg3,
                description: 'CargoX. A cargo service handling website with comprehensive features',
                link: 'https://github.com/vibin23/project-2'
            }
        ]
    };

    return (
        <section 
            id="projects" 
            className="flex flex-col py-20 px-5 justify-center 
                       bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 
                       animate-gradient-xy text-white overflow-hidden"
        >
            {/* Heading */}
            <div className="w-full">
                <div className="flex flex-col px-10 py-5 items-center md:items-start animate-fadeInUp">
                    <h1 className="text-4xl border-b-4 border-white mb-5 w-fit font-bold 
                                   transition duration-300 transform hover:text-black hover:scale-110">
                        Projects
                    </h1>
                    <p className="text-center md:text-left max-w-2xl">
                        These projects reflect my skills and experience in modern web development.
                        I have worked with HTML, CSS, JavaScript, React, MERN stack, MySQL, Web APIs, Git & GitHub. 
                        Check them out below:
                    </p>
                </div>
            </div>

            {/* Project Cards */}
            <div className="w-full mt-10">
                <div className="flex flex-col md:flex-row px-10 gap-8 justify-center items-center">
                    {config.projects.map((project, index) => (
                        <div 
                            key={index} 
                            className="relative bg-white text-black rounded-xl shadow-lg 
                                       overflow-hidden transform transition duration-500 
                                       hover:scale-105 hover:shadow-2xl animate-zoomIn"
                        >
                            {/* Project image */}
                            <img 
                                className="h-[200px] w-[350px] md:w-[400px] object-cover 
                                           transform transition duration-500 
                                           hover:scale-110 hover:opacity-90"
                                src={project.image} 
                                alt={`project-${index}`} 
                            />

                            {/* Description + Button */}
                            <div className="p-5 flex flex-col justify-between items-center">
                                <p className="text-center text-sm md:text-base mb-4">
                                    {project.description}
                                </p>
                                <a 
                                    className="bg-black text-white px-4 py-2 rounded-lg shadow-md 
                                               transform transition duration-300 
                                               hover:bg-secondary hover:text-black 
                                               hover:scale-105 hover:shadow-lg"
                                    target="_blank" 
                                    rel="noreferrer"
                                    href={project.link}
                                >
                                    View Project
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

