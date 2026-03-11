import { useState } from "react";
import Card from "../components/Card";
import js1 from "../assets/cert/js1.png";
import js2 from "../assets/cert/js2.png";
import python from "../assets/cert/python.png";
import mern from "../assets/cert/mern.png";
import html from "../assets/cert/html.png";

const certificates = [
  { id: 1, title: "JavaScript Essentials 1", image: js1 },
  { id: 2, title: "JavaScript Essentials 2", image: js2 },
  { id: 3, title: "Python Certification", image: python },
  { id: 4, title: "MERN Stack Certification", image: mern },
  { id: 5, title: "HTML Certification", image: html },
];

const Certificates = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const nextCert = () => setCurrentIndex((prev) => (prev + 1) % certificates.length);
  const prevCert = () => setCurrentIndex((prev) => (prev - 1 + certificates.length) % certificates.length);

  return (
    <Card id="certificates" shadow>
      <div className="max-w-6xl mx-auto px-6 py-14">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Certificates
        </h2>

        {/* Carousel */}
        <div className="flex flex-col items-center gap-6">
          {/* Certificate Card */}
          <div className="flex flex-col items-center bg-white shadow-lg rounded-2xl p-6 w-full max-w-sm md:max-w-md lg:max-w-lg transition-all duration-300 hover:scale-105">
            <img
              src={certificates[currentIndex].image}
              alt={certificates[currentIndex].title}
              className="w-full max-w-full h-auto object-contain rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold mb-4 text-center">
              {certificates[currentIndex].title}
            </h3>

            {/* Buttons & Arrows */}
            <div className="flex items-center gap-4">
              <button
                onClick={prevCert}
                className="bg-gray-800 text-white rounded-full p-3 md:p-4 hover:bg-gray-900 transition text-2xl md:text-3xl shadow-lg"
              >
                &#8592;
              </button>

              <button
                onClick={() => setIsModalOpen(true)}
                className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
              >
                View
              </button>

              <button
                onClick={nextCert}
                className="bg-gray-800 text-white rounded-full p-3 md:p-4 hover:bg-gray-900 transition text-2xl md:text-3xl shadow-lg"
              >
                &#8594;
              </button>
            </div>
          </div>
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
            <div className="relative w-full flex flex-col items-center max-w-4xl">
              <img
                src={certificates[currentIndex].image}
                alt={certificates[currentIndex].title}
                className="w-full max-w-full h-auto object-contain rounded-xl shadow-2xl transition-all duration-300"
              />

              <h3 className="text-xl md:text-2xl font-semibold mt-4 text-center mb-6 text-white">
                {certificates[currentIndex].title}
              </h3>

              <button
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-3 bg-red-600 text-white rounded hover:bg-red-700 transition text-lg md:text-xl shadow-lg"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default Certificates;
