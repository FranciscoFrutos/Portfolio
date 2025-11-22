export default function ProfileBubble({ personalInfo }) {
    return (<>
        <div className="-mt-20 mb-4 flex justify-center">
            <div className="w-36 h-36 rounded-full bg-neutral-800 border-4 border-white/10 shadow-xl overflow-hidden">
                <img src="/pfp.png" alt="profile" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.src = 'https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png' }} />
            </div>
        </div>

        <div className="text-center mt-2">
            <h1 className="text-xl font-semibold tracking-tight">{personalInfo.name}</h1>
            <p className="text-sm text-white/70 mt-1">{personalInfo.location}</p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-2 text-sm text-white/70">
            <a href={`mailto:${personalInfo.email}`} className="truncate hover:text-white">{personalInfo.email}</a>
            <a className="truncate">{personalInfo.phone}</a>
            <div className="flex gap-3 justify-center mt-2">
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-sm px-3 py-1 rounded-full bg-white/6 hover:bg-white/10">GitHub</a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-sm px-3 py-1 rounded-full bg-white/6 hover:bg-white/10">LinkedIn</a>
            </div>
          </div>
    </>);
}