import type { ReactNode } from "react";

interface CardProps {
  children?: ReactNode;
  className?: string;
  padding?: string;
  shadow?: boolean;
  rounded?: boolean;
  id?: string;
}

const Card = ({
  children,
  className = "",
  padding = "p-6",
  shadow = true,
  rounded = true,
  id
}: CardProps) => {

  const baseStyles = `
    relative
    bg-white/80 backdrop-blur-md
    ${padding}
    ${rounded ? "rounded-2xl" : ""}
    border border-gray-200/50
    transition-all duration-300 ease-out
  
    overflow-visible
    ${shadow 
      ? "shadow-[0_10px_40px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)]" 
      : ""}
  `;

  return (
    <section id={id} className={`${baseStyles} ${className}`}>
      
      {/* Glow Gradient Overlay */}
      <div className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 hover:opacity-100 transition duration-300 
        bg-linear-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 blur-xl overflow-hidden">
      </div>

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>

    </section>
  );
};

export default Card;
