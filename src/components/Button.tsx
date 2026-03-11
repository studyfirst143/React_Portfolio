import React from "react";

type Buttonvariants = "primary" | "secondary" | "warning";

interface Buttonprops {
  background?: Buttonvariants;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  children?: string;
  type?: "button" | "submit" | "reset";
}

const Button = ({
  background = "primary",
  className = "",
  onClick,
  children = "Click me",
  type = "button"
}: Buttonprops) => {
  const variants: Record<Buttonvariants, string> = {
    primary: "bg-gradient-to-r from-blue-500 to-blue-700 text-white hover:from-blue-600 hover:to-blue-800",
    secondary: "bg-gradient-to-r from-gray-400 to-gray-600 text-white hover:from-gray-500 hover:to-gray-700",
    warning: "bg-gradient-to-r from-red-500 to-red-700 text-white hover:from-red-600 hover:to-red-800",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-5 py-2 rounded-lg font-semibold transition-all duration-300 shadow-md ${variants[background]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
