export default function EducationCard({ education }) {
    return (
        <div className="bg-white/6 p-4 rounded-2xl border border-white/6 shadow-lg">
            <h3 className="text-lg font-semibold mb-3">Educación</h3>
            <div className="flex flex-col gap-4">
                {education.map((ed, i) => (
                    <article key={i} className="p-3 bg-white/4 rounded-xl border border-white/6">
                        <h4 className="font-semibold">{ed.title}</h4>
                        {ed.place && <p className="text-xs text-white/60">{ed.place} {ed.period ? `— ${ed.period}` : ""}</p>}
                        {ed.details && (
                            <ul className="mt-2 text-sm text-white/70 list-disc list-inside">
                                {ed.details.map((d, idx) => (
                                    <li key={idx}>{d}</li>
                                ))}
                            </ul>
                        )}
                    </article>
                ))}
            </div>
        </div>
    );
}