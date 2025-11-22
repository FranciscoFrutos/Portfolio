export default function DescriptionLayout({ children }) {
    return (    
         <main className="flex-1 w-full">
          <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 border border-white/8 shadow-2xl">
            {children}
          </div>
        </main>
    );
}