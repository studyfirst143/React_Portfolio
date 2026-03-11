import React, { useState, useEffect } from "react";


interface NavItem {
  label: string;
  targetId: string;
  icon: React.ReactNode; // use React.ReactNode instead of JSX.Element
}

interface TopBarProps {
  title?: string;
  navItems: NavItem[];
  className?: string;
}




const TopBar = ({ title = "Portfolio", navItems, className = "" }: TopBarProps) => {
  const [open, setOpen] = useState<boolean>(false);
  const [active, setActive] = useState<string>("home");

  // Update active link on scroll
  useEffect(() => {
    const handleScroll = () => {
      navItems.forEach(item => {
        const section = document.getElementById(item.targetId);
        if (section) {
          const top = section.offsetTop - 120;
          const bottom = top + section.offsetHeight;
          const scrollY = window.scrollY;
          if (scrollY >= top && scrollY < bottom) {
            setActive(item.targetId);
          }
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navItems]);

  // Base styles
  const baseStyles =
    "w-full fixed top-0 left-0 bg-white shadow-md px-6 py-3 flex items-center justify-between z-50 transition-all duration-300";

  return (
    <header className={`${baseStyles} ${className}`}>
      {/* LEFT TITLE */}
      <h1 className="text-xl font-bold tracking-wide text-gray-800">
        <span className="text-white mr-1 rounded border bg-black px-2">JV</span>
        {title}
      </h1>

      {/* RIGHT NAV + HAMBURGER */}
      <div className="flex items-center gap-4">
        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-4">
          {navItems.map(item => (
            <a
              key={item.targetId}
              href={`#${item.targetId}`}
              className={`flex items-center gap-1 px-3 py-2 rounded-md font-medium transition 
                ${active === item.targetId ? "bg-blue-100 text-blue-600" : "text-gray-700 hover:bg-blue-50 hover:text-blue-500"}`}
            >
              {item.icon} {item.label}
            </a>
          ))}
        </nav>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-700 focus:outline-none"
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-14 right-4 bg-white shadow-lg rounded-xl p-4 flex flex-col gap-2 md:hidden">
          {navItems.map(item => (
            <a
              key={item.targetId}
              href={`#${item.targetId}`}
              className={`flex items-center gap-2 px-3 py-2 rounded-md font-medium transition
                ${active === item.targetId ? "bg-blue-100 text-blue-600" : "text-gray-700 hover:bg-blue-50 hover:text-blue-500"}`}
              onClick={() => setOpen(false)}
            >
              {item.icon} {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default TopBar;
