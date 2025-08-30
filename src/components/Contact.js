export default function Contact() {
    const config = {
        email: 'vvibin005@gmail.com',
        phone: '9686622321'
    };

    return (
        <section 
            id="contact" 
            className="flex flex-col px-5 py-32 text-white 
                       bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 
                       animate-gradient-xy overflow-hidden"
        >
            <div className="flex flex-col items-center text-center animate-fadeInUp">
                {/* Heading */}
                <h1 className="text-4xl border-b-4 border-white mb-5 w-fit font-bold 
                               transition duration-300 transform hover:text-black hover:scale-110">
                    Contact
                </h1>

                {/* Subtitle */}
                <p className="pb-5 max-w-xl">
                    If you want to discuss more in detail, please contact me
                </p>

                {/* Contact Info */}
                <p className="py-2 hover:scale-105 transition-transform">
                    <span className="font-bold">Email :</span> {config.email}
                </p>
                <p className="py-2 hover:scale-105 transition-transform">
                    <span className="font-bold">Phone :</span> {config.phone}
                </p>

                {/* Buttons */}
                <div className="flex gap-6 mt-8">
                    <a 
                        href={`mailto:${config.email}`} 
                        className="bg-black text-white px-5 py-2 rounded-lg shadow-md 
                                   hover:bg-white hover:text-black transition"
                    >
                        Send Email
                    </a>
                    <a 
                        href={`tel:${config.phone}`} 
                        className="bg-black text-white px-5 py-2 rounded-lg shadow-md 
                                   hover:bg-white hover:text-black transition"
                    >
                        Call Me
                    </a>
                </div>
            </div>
        </section>
    );
}
