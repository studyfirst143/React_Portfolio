import Card from '../components/Card'
import cpp from '../assets/skills/c++.webp'
import cs from '../assets/skills/cs.webp'
import java from '../assets/skills/java.webp'
import html from '../assets/skills/html.webp'
import css from '../assets/skills/css.webp'
import xampp from '../assets/skills/xampp.webp'
import vscode from '../assets/skills/vscode.webp'
import js from '../assets/skills/javascript.webp'
import php from '../assets/skills/php.webp'
import mysql from '../assets/skills/mysql.webp'
import tailwind from '../assets/skills/tl.webp'
import react from '../assets/skills/react.webp'
import node from '../assets/skills/nodejs.webp'
import express from '../assets/skills/expressjs.png'
import mongo from '../assets/skills/mongodb.webp'
import ts from '../assets/skills/ts.webp'
import rest from '../assets/skills/restapi.webp'
import vite from '../assets/skills/vite.png'
import postman from '../assets/skills/postman.webp'
import atlas from '../assets/skills/atlas.webp'
import compass from '../assets/skills/compass.webp'
import github from '../assets/skills/github.webp'
import git from '../assets/skills/git.webp'

const Skills = () => {
  return (
    <Card id="skills" >

      <div className="text-center max-w-4xl mx-auto">

        {/* Quote */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-wide mt-10">
          Do what you love, <span className="text-blue-600">love what you do</span>
        </h2>

        {/* Paragraph */}
        <p className="mt-4 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">
          I believe that passion is the key to mastering technology. 
          I continuously improve my programming skills by building real-world projects, 
          exploring new tools, and writing clean, efficient, and scalable code. 
          Here are the technologies and tools I regularly use.
        </p>

        {/* TECHNICAL SKILLS */}
        <h3 className="mt-10 text-xl sm:text-2xl font-semibold text-gray-800">
          Technical Skills
        </h3>

        <div className="mt-6 grid grid-cols-3 sm:grid-cols-5 gap-6 place-items-center">

          <div className="flex flex-col items-center group">
            <img src={cpp} alt="C++" className="w-14 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">C++</span>
          </div>

          <div className="flex flex-col items-center group">
            <img src={cs} alt="C#" className="w-14 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">C#</span>
          </div>

          <div className="flex flex-col items-center group">
            <img src={java} alt="Java" className="w-14 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">Java</span>
          </div>

          <div className="flex flex-col items-center group">
            <img src={html} alt="HTML" className="w-14 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">HTML</span>
          </div>

          <div className="flex flex-col items-center group">
            <img src={css} alt="CSS" className="w-14 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">CSS</span>
          </div>

            <div className="flex flex-col items-center group">
            <img src={js} alt="js" className="w-14 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">Javascript</span>
          </div>

            <div className="flex flex-col items-center group">
            <img src={php} alt="php" className="w-14 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">Php</span>
          </div>

            <div className="flex flex-col items-center group">
            <img src={mysql} alt="mysql" className="w-14 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">Mysql</span>
          </div>

            <div className="flex flex-col items-center group">
            <img src={tailwind} alt="tl" className="w-14 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">Tailwindcss</span>
          </div>

          
            <div className="flex flex-col items-center group">
            <img src={react} alt="react" className="w-14 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">React JS</span>
          </div>

          
            <div className="flex flex-col items-center group">
            <img src={node} alt="node" className="w-14 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">Node JS</span>
          </div>

          
            <div className="flex flex-col items-center group">
            <img src={express} alt="express" className="w-30 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">Express JS</span>
          </div>


          
            <div className="flex flex-col items-center group">
            <img src={mongo} alt="MONGODB" className="w-20 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">MongoDB</span>
          </div>

          
            <div className="flex flex-col items-center group">
            <img src={ts} alt="ts" className="w-14 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">TypeScript</span>
          </div>

          
            <div className="flex flex-col items-center group">
            <img src={vite} alt="vite" className="w-14 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">Vite</span>
          </div>

          
            <div className="flex flex-col items-center group">
            <img src={rest} alt="tl" className="w-20 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">RestAPI</span>
          </div>

           <div className="flex flex-col items-center group">
            <img src={github} alt="github" className="w-20 h-14 sm:w-18 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">Github</span>
          </div>

           <div className="flex flex-col items-center group">
            <img src={git} alt="git" className="w-20 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">Git</span>
          </div>

        </div>

        {/* TOOLS USED */}
        <h3 className="mt-12 text-xl sm:text-2xl font-semibold text-gray-800">
          Tools Used
        </h3>

        <div className="mt-6 grid grid-cols-3 sm:grid-cols-5 gap-6 place-items-center">

          <div className="flex flex-col items-center group">
            <img src={vscode} alt="VS Code" className="w-14 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">VS Code</span>
          </div>

          <div className="flex flex-col items-center group">
            <img src={xampp} alt="XAMPP" className="w-14 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">XAMPP</span>
          </div>

          
           <div className="flex flex-col items-center group">
            <img src={postman} alt="XAMPP" className="w-18 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">PostMan</span>
          </div>

           <div className="flex flex-col items-center group">
            <img src={atlas} alt="XAMPP" className="w-18 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">MongoDB Atlas</span>
          </div>

          
           <div className="flex flex-col items-center group">
            <img src={compass} alt="XAMPP" className="w-18 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-sm font-medium">MongoDB Compass</span>
          </div>

        </div>

      </div>

    </Card>
  )
}

export default Skills
