function Projects() {
    const projects = [
        {
            title: 'Honours Thesis: Protecting Australia\'s Maritime Trade',
            description: 'Designed and implemented a Python + SQLite pipeline to process 2023 AIS shipping data at multi-GB scale (20,000+ vessels), reducing data preparation time by 85% and improving strait crossing detection accuracy by 70%.',
            tools: ['Python', 'SQLite', 'Geospatial Analysis', 'Data Visualization'],
            link: '#projects'
        },
        {
            title: 'Drone Payload',
            description: 'Led a team delivering a hardware-software monitoring platform with live feed, target detection, and environmental data. Built the web interface, database, and Flask server, improving real-time monitoring and logging by 45%.',
            tools: ['Flask', 'Web UI', 'Database Design', 'Unit Testing'],
            link: '#projects'
        },
        {
            title: 'File Zipper',
            description: 'Designed an AWS EC2-based file compression application with autoscaling, persistent storage, and queue-backed processing. Improved file extraction performance by 20% using S3 for long-term storage and SQS for short-term workflows.',
            tools: ['JavaScript', 'AWS EC2', 'S3', 'SQS'],
            link: '#projects'
        }
    ];

    return (
        <div id="projects" className="Projects w-full mt-16 md:mt-24">
            <h2 className="text-5xl md:text-7xl lg:text-9xl w-auto mx-10 md:mx-40 lg:mx-80 text-ironmanred font-formula">PROJECTS</h2>

            <div className="flex overflow-x-scroll scrollbarhide overflow-y-hidden sm:mb-32">
                {projects.map((project, index) => (
                    <div key={project.title} className={"bg-customwhite flex-none w-96 h-120 mx-6 p-10 md:p-8 lg:p-10 relative " + (index === 0 ? 'ml-0 md:ml-32 lg:ml-70' : index === projects.length - 1 ? 'mr-0 md:mr-32 lg:mr-70' : '')}>
                        <h1 className="text-4xl font-formula">{project.title}</h1>
                        <h2 className="mt-4 font-tt-demibold">{project.description}</h2>
                        <div className="absolute bottom-0 w-full">
                            <h3 className="text-3xl font-formula">TOOLS USED</h3>
                            <div className="grid grid-cols-2">
                                {project.tools.map((tool) => (
                                    <h3 key={tool} className="text-xl font-tt-demibold">{tool}</h3>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <p className="visible sm:hidden mt-10 mb-32 w-auto mx-10 text-ironmanred inline-flex align-right text-xl font-formula">Scroll Across <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg></p>
        </div>
    );
}

export default Projects;
