"use client";

export default function Navbar() {
  return (
    <nav className="fixed top-0 inset-x-0 flex justify-between items-center py-5 px-8 md:px-16 z-[100] bg-white">
      {/* Logo */}
      <div className="text-lg font-black tracking-tight">NANDA</div>
      
      {/* Navigation Links - Centered */}
      <div className="hidden md:flex gap-8 text-xs font-medium uppercase tracking-widest text-gray-600">
        <a href="#about" className="hover:text-black transition-colors duration-300">About</a>
        <a href="#work" className="hover:text-black transition-colors duration-300">Work</a>
        <a href="#contact" className="hover:text-black transition-colors duration-300">Contact</a>
      </div>

      {/* CTA Button */}
      <button className="bg-black text-white px-5 py-2.5 text-xs font-medium uppercase tracking-wider rounded-md hover:bg-gray-900 transition-colors duration-300">
        Get Template
      </button>
    </nav>
  );
}