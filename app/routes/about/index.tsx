const AboutPage = () => {
    return ( 
        <div className="max-w-5xl mx-auto px-6 py-16 bg-gray-900">

            <div className="flex flex-col md:flex-row md:items-start items-center gap-10 mb-12">
                <img src="/images/profile-img.jpg" alt="profile" className="w-40 h-40 rounded-4xl object-cover border-4 border-blue-500 shadow-m" />
                <div>
                    <h2 className="text-3xl font-bold text-white">
                        Hey, I'm Gustavo Lieb 😁
                    </h2>
                    <p className="text-gray-300 text-lg">
                        Passionate about frontend, databases, and backend. Transforming ideas into intelligent systems that have impacted thousands of users.
                    </p>
                </div>
            </div>

            <div className="mb-12">
                <h2 className="text-2xl font-semibold text-white mb-4">
                    My Missions
                </h2>
                <p className="text-gray-300 leading-relaxed">
                    My programming journey began through my father's influence, leading me to enroll in a Software Engineering program and fully immerse myself in the technology field. Since then, I have been developing practical Front-End and Back-End projects using React JS, Python, Flask, Java, APIs, and databases such as MySQL and MongoDB, always seeking to learn through practice and evolve as a developer. I am organized, proactive, and motivated to seize my first opportunity in the field to apply my knowledge and grow professionally.
                </p>
            </div>

            <h2 className="text-2xl font-semibold text-white mb-4">
                🚀 Tech I Use
            </h2>

            <ul className="flex flex-wrap gap-4 text-sm text-gray-300">
                {[
                    'React Js',
                    'Flask',
                    'Python',
                    'Git & GitHub',
                    'Build & Deploy',
                    'MongoDB',
                    'Sql & MySql',
                    'Tailwind CSS',
                    'JavaScript',
                ]. map((tech) => (
                    <li key={tech} className="bg-gray-700 px-3 py-1 rounded-md">
                        {tech}
                    </li>    
                ))}
            </ul>
        </div>
     );
}
 
export default AboutPage;