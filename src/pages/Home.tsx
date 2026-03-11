import { TypeAnimation } from "react-type-animation";
import Card from '../components/Card';
import profile from '../assets/myprofile.jpg';
import Button from '../components/Button';
import CV from '../assets/RESUME_JUDEVILLARANTE.pdf';

const Home = () => {
  return (
    <div>
      <Card shadow id="home">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center 
            gap-6 sm:gap-8 md:gap-10 lg:gap-16 
            px-4 sm:px-10 md:px-16 lg:px-24 py-12">

            {/* PROFILE IMAGE */}
            <img
              src={profile}
              alt="Profile"
              className="
                w-50 h-50 
                sm:w-40 sm:h-40 
                md:w-56 md:h-56 
                lg:w-80 lg:h-80 
                xl:w-100 xl:h-100
                rounded-full border-4 border-gray-300 object-cover
              "
            />

            {/* TEXT SECTION */}
            <div className="text-center sm:text-left">
              <h1 className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 
                font-bold whitespace-normal sm:whitespace-nowrap md:mb-10">
                Hi, I'm Jude Villarante
              </h1>

              {/* AUTO TYPING TITLE */}
              <h2 className="mt-4 mb-4 text-lg sm:text-lg md:text-xl lg:text-2xl xl:text-4xl font-semibold">
                <TypeAnimation
                  sequence={[
                    "Software Developer", 4000,
                    "Web Developer", 4000,
                    "Former Full-Time IT Lecturer", 4500,
                  ]}
                  speed={50}
                  wrapper="span"
                  repeat={Infinity}
                  className="text-blue-600 font-bold"
                />
              </h2>

              {/* DESCRIPTION */}
              <p className="mt-3 mb-10 text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl 
                text-gray-700 leading-relaxed 
                max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl">
                I’m a former Full-time IT Lecturer pursuing my dream of becoming a Software Engineer. 
                I create responsive and dynamic web applications that solve real-world business challenges, 
                turning ideas into clean, scalable code.
              </p>

              {/* BUTTONS */}
              <div className="mt-5 flex flex-wrap justify-center sm:justify-start gap-3">
                {/* Open CV in new tab */}
                <a
                  href={CV}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button background="primary">View CV</Button>
                </a>

                <a
                  href="#contact"
                  className="bg-red-500 text-white hover:bg-red-700 px-4 py-2 rounded transition"
                >
                  Send Email
                </a>
              </div>

            </div>

          </div>
        </div>
      </Card>
    </div>
  );
};

export default Home;
