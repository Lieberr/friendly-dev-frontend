import { Link } from "react-router";

const AboutPreview = () => {
    return ( 
        <section className="mt-12 p-10 flex flex-col 
        md:flex-row items-center gap-8 bg-gray-900">

            <img src="/images/profile-img.jpg" alt="profile" className="w-32 h-32 rounded-4xl object-cover border-4 border-blue-500 shadow-m" />

            <div >
                <h2 className="text-2xl font-bold text-white mb-2">
                   👦 About Me
                </h2>
                <p className="text-gray-200 mb-4 max-w 4xl">
                    I am a full-stack developer with a passion for creating modern and scalable web applications, transforming ideas into digital products.

I work primarily with React, Flask, and APIs, always striving for best practices and clean code.

I enjoy studying new technologies, building my own projects, and constantly evolving as a developer.
                </p>
                <Link to='/about' className="inline-block text-blue-400 hover:underline text-sm">
                    Learn More About Me 
                </Link>
            </div>
        </section>
     );
}
 
export default AboutPreview;
