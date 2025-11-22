export default function InfoLayout({ children }) {
    return (
        <aside className="md:w-80 w-full flex-shrink-0 bg-gradient-to-b from-white/6 to-white/3 backdrop-blur-sm rounded-3xl p-6 border border-white/8 shadow-2xl md:sticky top-6 h-fit">
          <div className="w-full h-28 rounded-2xl overflow-hidden mb-6 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
            {children}
        </aside>
    );
}