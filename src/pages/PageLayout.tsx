import { useState, useRef, useEffect } from "react";
import {
  FaHome,
  FaUser,
  FaLaptopCode,
  FaProjectDiagram,
  FaCertificate,
  FaEnvelope,
  FaRobot,
  FaTimes
} from "react-icons/fa";

import TopBar from "../components/TopBar";
import About from "./About";
import Certificates from "./Certificates";
import ContactMe from "./ContactMe";
import Footer from "./Footer";
import Home from "./Home";
import Projects from "./Projects";
import Skills from "./Skills";
import profile from "../assets/myprofile.jpg";

type Message = {
  sender: "user" | "bot";
  text: string;
  img?: string;
};

const PageLayout = () => {
  const navItems = [
    { label: "Home", targetId: "home", icon: <FaHome /> },
    { label: "About Me", targetId: "about", icon: <FaUser /> },
    { label: "Skills", targetId: "skills", icon: <FaLaptopCode /> },
    { label: "Projects", targetId: "projects", icon: <FaProjectDiagram /> },
    { label: "Certificates", targetId: "certificates", icon: <FaCertificate /> },
    { label: "Contact Me", targetId: "contact", icon: <FaEnvelope /> },
  ];

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Hello! I'm your portfolio assistant. You can ask questions about the creator, skills, services, tech stack, and projects.",
      img: profile
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef<HTMLDivElement | null>(null);

  /* AUTO SCROLL */
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  /* BOT ANSWERS */
  const answers: Record<string, string> = {
    "who is your creator":
      "My creator is Jude Villarante, a Full Stack Web Developer and former IT Lecturer from Eastern Samar State University - Can-Avid Campus.",
    "tell me about your creator":
      "Jude Villarante is a Full Stack Web Developer with experience building scalable web applications using the MERN stack, PHP, and C#. He previously worked as an IT Lecturer and guided more than 700 students in programming and software development.",
    "tech stack":
      "The main technologies used by the creator include the MERN Stack (MongoDB, ExpressJS, ReactJS, NodeJS) along with JavaScript, TypeScript, PHP, MySQL, HTML5, CSS3, and Tailwind CSS.",
    "what tech stack":
      "The creator mainly works with the MERN Stack: MongoDB, ExpressJS, ReactJS, and NodeJS. He also uses PHP and MySQL for some systems and integrates REST APIs with modern frontend technologies.",
    "skills":
      "The creator's technical skills include C++, C#, Java, JavaScript, TypeScript, PHP, HTML5, CSS3, ReactJS, NodeJS, ExpressJS, TailwindCSS, MongoDB, MySQL, REST API development, authentication systems using JWT, database design, debugging, and building full-stack web applications.",
    "services":
      "The creator offers services such as Full Stack Web Development, REST API Development, CRUD Application Development, Database Design, Authentication and Authorization Systems, and custom system development for organizations and businesses.",
    "projects":
      "Projects built by the creator include the AvidTurer Hotel Reservation System (MERN Stack), a Web-Based Building Permit Tracking System for a Municipal Engineering Office, a Pageant Tabulation System, a Pharmacy Point of Sale and Inventory System, an AI Chatbot, and more than 50 CRUD desktop systems developed using C# and MySQL.",
    "education":
      "The creator graduated with a Bachelor of Science in Information Technology from Eastern Samar State University - Can-Avid Campus in June 2024.",
    "experience":
      "The creator previously worked as a Full-Time IT Lecturer at Eastern Samar State University where he taught computer programming, web development, and data structures while mentoring hundreds of BSIT students.",
    "programming languages":
      "Programming languages used by the creator include C++, C#, Java, JavaScript, TypeScript, PHP, HTML5, and CSS3.",
    "tools":
      "Tools used by the creator include Git, GitHub, Postman, MongoDB Atlas, MongoDB Compass, VS Code, and XAMPP."
  };

  /* QUESTIONS GUIDE */
  const guide = [
    "Who is your creator?",
    "Tell me about your creator",
    "What tech stack was used?",
    "What skills does the creator have?",
    "What programming languages do you know?",
    "What tools do you use?",
    "What services does the creator offer?",
    "What projects were built?",
    "What experience does the creator have?",
    "What is the creator's education?"
  ];

  /* SEND MESSAGE */
  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg: Message = { sender: "user", text: input };
    setMessages(prev => [...prev, userMsg]);

    const question = input.toLowerCase();
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      let reply =
        "Hello, I'm sorry I can't understand. Here are the questions you can ask:\n\n" +
        guide.join("\n");

      for (let key in answers) {
        if (question.includes(key)) {
          reply = answers[key];
        }
      }

      const botMsg: Message = { sender: "bot", text: reply, img: profile };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      <TopBar navItems={navItems} />
      <Home />
      <About />
      <Skills />
      <Projects />
      <Certificates />
      <ContactMe />
      <Footer />

      {/* FLOATING BUTTON WITH "Chat with Me" LABEL */}
      <div className="fixed bottom-5 right-5 flex flex-col items-center z-50 space-y-2">
        {/* Animated label */}
        {!open && (
          <div className="mb-2 bg-indigo-600 text-white text-xs px-3 py-1 rounded-full shadow-lg animate-pulse cursor-pointer select-none">
            Chat with Me
          </div>
        )}

        {/* Button */}
        <div
          onClick={() => setOpen(!open)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white w-14 h-14 rounded-full flex items-center justify-center text-xl shadow-lg cursor-pointer transition-transform duration-300 ease-in-out transform hover:scale-110"
        >
          {open ? <FaTimes /> : <FaRobot />}
        </div>
      </div>

      {/* CHATBOX */}
      {open && (
        <div className="fixed bottom-24 right-5 w-90 max-w-[90%] h-125 bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 border border-gray-200">

          {/* HEADER */}
          <div className="bg-indigo-600 text-white text-center py-4 font-semibold text-lg">
            Portfolio Assistant
          </div>

          {/* MESSAGES */}
          <div ref={chatRef} className="flex-1 overflow-y-auto p-4 space-y-3 text-sm">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} items-start`}
              >
                {msg.sender === "bot" && msg.img && (
                  <img src={msg.img} alt="profile" className="w-8 h-8 rounded-full mr-2" />
                )}

                <div
                  className={`px-4 py-2 rounded-2xl max-w-[80%] whitespace-pre-line shadow ${
                    msg.sender === "user" ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* TYPING */}
            {isTyping && (
              <div className="flex items-start">
                <img src={profile} alt="profile" className="w-8 h-8 rounded-full mr-2" />
                <div className="bg-gray-100 text-gray-800 px-4 py-2 rounded-2xl flex space-x-1">
                  <span className="animate-bounce">.</span>
                  <span className="animate-bounce delay-150">.</span>
                  <span className="animate-bounce delay-300">.</span>
                </div>
              </div>
            )}
          </div>

          {/* INPUT */}
          <div className="flex border-t border-gray-200">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") sendMessage(); }}
              placeholder="Ask something..."
              className="flex-1 px-4 py-3 outline-none text-sm"
            />
            <button
              onClick={sendMessage}
              className="bg-indigo-600 text-white px-5 hover:bg-indigo-700"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default PageLayout;