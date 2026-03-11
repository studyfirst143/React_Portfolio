import Card from "../components/Card";
import awardingphoto from "../assets/about/students.jpg";
import extensionactivity from "../assets/about/activityvideo.mp4";

const About = () => {
  return (
    <Card id="about" shadow>
      <div className="max-w-6xl mx-auto px-6 py-14">

        {/* TITLE */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
          About Me
        </h2>

        {/* INTRO PARAGRAPH */}
        <p className="text-gray-700 text-base md:text-lg leading-relaxed max-w-4xl mx-auto text-center mb-14">
       BSIT graduate from Eastern Samar State University – Can-Avid Campus (2019–2024). Appointed as a Full-Time IT Lecturer on July 2024, and served until December 2025, when I formally resigned to pursue opportunities in software development and technology. 
          <br /><br />
          I handled several core IT subjects including <span className="font-semibold">Computer Programming 1 (C++), Object-Oriented Programming (C#), 
          Computer Programming 2 (C#), Data Structures and Algorithms (JavaScript),</span> and <span className="font-semibold">Information Management (MySQL).</span> 
          Teaching these courses strengthened my passion for software development, problem-solving, and mentoring future IT professionals.
        </p>

        {/* SECTION 1 - IMAGE LEFT TEXT RIGHT */}
        <div className="grid md:grid-cols-2 gap-10 items-center mb-16">

          {/* IMAGE */}
        

          {/* TEXT */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">
              Best in Programming Award Recognition
            </h3>

            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              This moment captures the awarding ceremony where my students from all first-year sections received recognition 
              as <span className="font-semibold">Best in Programming</span>. This achievement reflects my dedication to teaching fundamental programming concepts and guiding students to develop strong problem-solving and coding skills. Seeing my students succeed is one of my greatest accomplishments as an educator.
            </p>
          </div>
            <img
            src={awardingphoto}
            alt="Best in Programming Award"
            className="rounded-2xl shadow-lg w-full object-cover"
          />
        </div>

        

        {/* SECTION 2 - TEXT LEFT VIDEO RIGHT */}
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* TEXT */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">
              Extension Activity: Binibining Sirak Dolores Turismo 2025
            </h3>

            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              This extension activity was conducted in collaboration with the entire faculty during the 
              <span className="font-semibold"> Binibining Sirak Dolores Turismo 2025</span> event.  
              I developed the official tabulation system used in the pageant, ensuring accurate and real-time scoring.  
              The system performed smoothly and contributed to the success of the event, demonstrating my ability to build 
              reliable software solutions for real-world applications.
            </p>
          </div>

          {/* VIDEO */}
          <video
            src={extensionactivity}
            controls
            className="rounded-2xl shadow-lg w-full h-100"
          />
        </div>

      </div>
    </Card>
  );
};

export default About;
