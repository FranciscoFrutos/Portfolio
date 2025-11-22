export default function ExperienceCard({ experience }) {
    return (
        <div className="bg-white/6 p-4 rounded-2xl border border-white/6 shadow-lg">
            <h3 className="text-lg font-semibold mb-3">Experiencia</h3>
            <div className="flex flex-col gap-4">
                {experience.map((exp, i) => (
                    <article key={i} className="p-3 bg-white/4 rounded-xl border border-white/6">
                        <div className="flex items-start justify-between">
                            <div>
                                <h4 className="font-semibold">{exp.title}</h4>
                                <p className="text-xs text-white/60">{exp.period}</p>
                            </div>
                        </div>
                        <p className="mt-2 text-sm text-white/70">{exp.description}</p>
                    </article>
                ))}

            </div>
        </div>
    );
}