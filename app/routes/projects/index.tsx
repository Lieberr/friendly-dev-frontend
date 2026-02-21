import type { Route } from "./+types/index";
import { useState } from "react";
import type { Project, StrapiProject, StrapiResponse } from "~/types"
import ProjectCard from "~/components/ProjectCard";
import Pagination from "~/components/Pagination";
import { AnimatePresence, motion } from "framer-motion";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "The friendly Dev | Projects" },
    { name: "description", content: "My Website Projects Portfólio" },
  ];
}


export async function loader({ request }: Route.LoaderArgs):Promise<{projects: Project[]}> { 
    const res = await fetch(`${import.meta.env.VITE_API_URL}/projects?populate=*`);
    const json:StrapiResponse<StrapiProject> = await res.json();

    const projects = json.data.map((item) => ({
        id: item.id,
        documentId: item.documentId,
        title: item.title,
        description: item.description,
        image: item.image?.url ? `${item.image.url}` : '/images/no-image.png',
        url: item.url,
        date: item.date,
        category: item.category,
        featured: item.featured
    }))

    return {projects}
 }

const ProjectPage = ({loaderData}: Route.ComponentProps) => {
    const {projects} = loaderData as {projects: Project[]}
    console.log(projects)



    const [selectedCategory, setSeletedCategory] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const projectsPerPage = 4;
    

    //get unique categorys

    const categories = ['all', ...new Set(projects.map((project) => project.category))]
    console.log(categories)

    //Filter project base on categories

    const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(project => project.category === selectedCategory)



    // Calculate total pages

    const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);

    //Get current pages projects

    const indexOfLast = currentPage * projectsPerPage;
    const indexOfFirts = indexOfLast - projectsPerPage
    const currentProjects = filteredProjects.slice(indexOfFirts, indexOfLast)

    //Pagination button render



    return ( 
        <section>
            <h2 className="text-3xl text-white font-bold mb-8">
                🚀 Projects
            </h2>

            <div className="flex flex-wrap gap-2 mb-8">
                {categories.map((category, index) => (
                    <button
                    className={`cursor-pointer px-3 py-1 rounded text-sm ${selectedCategory
                        === category ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-200'
                    }`}
                    key={index}
                    onClick={() => {
                        setSeletedCategory(category);
                        setCurrentPage(1)
                    }}>
                        {category}
                    </button>
                ))}
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                layout
                className="grid gap-6 sm:grid-cols-2">
                    {currentProjects.map((project) => (
                        <motion.div
                        key={project.id}
                        layout>
                            <ProjectCard project={project} />
                        </motion.div>
                    ))}
                </motion.div>
            </AnimatePresence>
            <Pagination totalPages={totalPages} currentPage={currentPage} onPageChange={setCurrentPage}/>
        </section>
     );
}
 
export default ProjectPage;