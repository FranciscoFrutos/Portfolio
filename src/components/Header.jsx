export default function Header(args) {

    const { personalInfo } = args;
    return (
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
                <h2 className="text-2xl font-bold">Perfil Profesional</h2>
                <p className="text-sm text-white/70 mt-1 max-w-2xl">{personalInfo.profile}</p>
            </div>

            <div className="mt-2 md:mt-0 flex items-center gap-3">
                <button className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 shadow-md text-sm cursor-pointer" onClick={() => window.location.href = `mailto:${personalInfo.email}`}>Contactar</button>

            </div>
        </header>
    );
}