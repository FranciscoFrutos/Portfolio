import Navbar from "../components/Navbar";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row gap-6">
        {children}
      </div>
    </div>
  );
}