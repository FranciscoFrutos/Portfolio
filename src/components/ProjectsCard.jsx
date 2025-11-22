import React, { useState, useEffect } from "react";
import { getProjects } from "../api/projects";

export default function ProjectsCard({ onHover, onLeave }) {

    const [projects, setProjects] = useState([]);
    const [showPreview, setShowPreview] = useState();

    async function fetchProjects() {
        setProjects(await getProjects() || []);
        console.log(projects.stack);

    }

    useEffect(() => {
        fetchProjects();
    }, []);

    function handleMouseEnter(project) {
        onHover(project.stack);
        setShowPreview(project.id);
    }
    function handleMouseLeave() {
        onLeave();
        setShowPreview(null);
    }

    return (
        <div className="bg-white/6 p-4 rounded-2xl border border-white/6 shadow-lg ">
            <h3 className="text-lg font-semibold mb-3">Proyectos</h3>
            <div className="flex flex-col gap-4">

                {projects.map((project) => (
                    <article key={project.id}
                        className="p-3 bg-white/4 rounded-xl border border-white/6 hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-500 cursor-pointer"
                        onMouseEnter={() => handleMouseEnter(project)}
                        onMouseLeave={handleMouseLeave}
                    >

                        <h4 className="font-semibold">{project.title}</h4>
                        <p className="mt-2 text-sm text-white/70">{project.description}</p>
                        {project.stack && (
                            <p className="mt-2 text-sm text-white/70">Tecnologías: {project.stack.map(tech => tech).join(", ")}</p>
                        )}
                        {project.link && (
                            <a href={project.link} className="mt-2 text-sm text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">
                                Ver proyecto
                            </a>
                        )}
                        {project.repo && (
                            <a href={project.repo} className={`mt-2 text-sm  hover:underline ${showPreview === project.id ? "text-white font-semibold" : "text-blue-400"}`} target="_blank" rel="noopener noreferrer">
                                Ver repositorio
                            </a>
                        )}

                        <p className="mt-2 m-1 rounded-xl overflow-hidden transition-all duration-500 ease-in-out "
                            style={{
                                maxHeight: showPreview === project.id && project.preview ? "500px" : "0px"
                            }}
                        >
                            <img src={project.preview} alt={project.title} />
                        </p>


                    </article>
                ))}

            </div>
        </div>
    );
}