import { getTechStack } from "../api/techStack";
import React, { useState, useEffect } from "react";

export default function TechStack({ highlighted = [] }) {

    const [techStack, setTechStack] = useState([]);

    async function fetchTechStack() {

        setTechStack(await getTechStack() || []);
    }

    useEffect(() => {
        fetchTechStack();
    }, []);

    return (
        <nav className="mt-6">
            <ul className="flex flex-col gap-2 text-sm text-white/70">
                <h3 className="text-lg font-semibold mb-3">Tech Stack</h3>
                {techStack.map((tech, index) => {
                    const isHighlighted = highlighted.includes(tech.name);
                    return (
                        <li key={index} className={`px-3 py-1 flex items-center gap-2 rounded-full text-sm transition-all duration-300 ease-in-out
                         ${highlighted.length > 0? isHighlighted ? "bg-gradient-to-r from-blue-500 to-indigo-500 scale-[1.1]" : "filter blur-sm scale-[0.9]" : "bg-white/10"}`}>
                            <img src={tech.icon} alt={tech.name} className="w-4 h-4" />
                            {tech.name}
                        </li>
                    )
                })}

            </ul>
        </nav>
    );
}