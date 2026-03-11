import { useState } from "react";
import Card from "../components/Card";
import { FaGithub, FaGlobe } from "react-icons/fa";

/* ================= TABULATION SYSTEM IMAGES ================= */
import judgelogin from "../assets/tabulation/judgelogin.png";
import judgescoring from "../assets/tabulation/judgescoringdashboard.png";
import adminlogin from "../assets/tabulation/adminlogin.png";
import admindashboard from "../assets/tabulation/admindashboard.png";
import admincandidate from "../assets/tabulation/admincandidatemanagement.png";
import adminexposures from "../assets/tabulation/adminexposuresmanagent.png";
import adminfinalist from "../assets/tabulation/adminfinalist.png";
import adminjudgem from "../assets/tabulation/adminjudgemanagement.png";
import adminmonitor from "../assets/tabulation/adminmonitorresult.png";
import adminprinteddocs from "../assets/tabulation/adminprinteddocument.png";
import adminreports from "../assets/tabulation/adminreports.png";
import admintopcandidates from "../assets/tabulation/admintopcandidates.png";

/* ================= HOTEL SYSTEM IMAGES ================= */
import guestlogin from "../assets/hotel/clientlogin.png";
import guestdashboard from "../assets/hotel/guestdashboard.png";
import guestprofile from "../assets/hotel/guestprofilemodal.png";
import guestreservation from "../assets/hotel/guestreservation-records.png";
import guestregister from "../assets/hotel/guestsregistration.png";
import adminandstafflogin from "../assets/hotel/AdminStafflogin.png";
import admincheckinrecords from "../assets/hotel/admincheckinrecords.png";
import adminaccounts from "../assets/hotel/adminaccountmanagement.png";
import adminhoteldashboard from "../assets/hotel/admindashboard.png";
import adminhotelprinteddocs from "../assets/hotel/adminprinteddocument.png";
import adminhotelreports from "../assets/hotel/adminreports.png";
import adminreservation from "../assets/hotel/adminreservation.png";
import adminroommanagement from "../assets/hotel/adminroommanagement.png";

/* ================= CRUD SYSTEM IMAGES ================= */
import crud_login from "../assets/crud/crud_loginform.png";
import crud_register from "../assets/crud/crud_registrationform.png";
import crud_table from "../assets/crud/crud_table.png";
import crud_addmodal from "../assets/crud/crud_addmodal.png";
import crud_updatemodal from "../assets/crud/crud_updatemodal.png";
import crud_deletemodal from "../assets/crud/crud_deletemodal.png";

/* ================= TRACKING SYSTEM IMAGES ================= */
import tsuserlogin from "../assets/tracking_system/ts_userslogin.png";
import tsuserpermits from "../assets/tracking_system/ts_userpemitsoptions.png";
import tsusernotification from "../assets/tracking_system/ts_users_notification.png";
import tsuserlandingpage from "../assets/tracking_system/ts_userlandingpage.png";
import tsadminlogin from "../assets/tracking_system/ts_adminlogin.png";
import tsadmindashboard from "../assets/tracking_system/ts_admin_dashboard.png";

/* ================= DATA ================= */

const tabulationImages = [
  { title: "Judge Login", image: judgelogin },
  { title: "Judge Scoring Dashboard", image: judgescoring },
  { title: "Admin Login", image: adminlogin },
  { title: "Admin Dashboard", image: admindashboard },
  { title: "Candidate Management", image: admincandidate },
  { title: "Exposure Management", image: adminexposures },
  { title: "Finalist List", image: adminfinalist },
  { title: "Judge Management", image: adminjudgem },
  { title: "Live Monitoring Result", image: adminmonitor },
  { title: "Printed Documents", image: adminprinteddocs },
  { title: "Reports", image: adminreports },
  { title: "Top Candidates", image: admintopcandidates },
];

const hotelImages = [
  { title: "Guest Login", image: guestlogin },
  { title: "Guest Dashboard", image: guestdashboard },
  { title: "Guest Profile", image: guestprofile },
  { title: "Reservation Records", image: guestreservation },
  { title: "Guest Registration", image: guestregister },
  { title: "Admin & Staff Login", image: adminandstafflogin },
  { title: "Check-in Records", image: admincheckinrecords },
  { title: "Account Management", image: adminaccounts },
  { title: "Hotel Dashboard", image: adminhoteldashboard },
  { title: "Printed Documents", image: adminhotelprinteddocs },
  { title: "Reports", image: adminhotelreports },
  { title: "Reservation Management", image: adminreservation },
  { title: "Room Management", image: adminroommanagement },
];

const crudImages = [
  { title: "Login Form", image: crud_login },
  { title: "Registration Form", image: crud_register },
  { title: "Student Records", image: crud_table },
  { title: "Add Student Modal", image: crud_addmodal },
  { title: "Update Student Modal", image: crud_updatemodal },
  { title: "Delete Student Modal", image: crud_deletemodal },
];

const trackingImages = [
  { title: "User Login", image: tsuserlogin },
  { title: "User Landing Page", image: tsuserlandingpage },
  { title: "Permit Options", image: tsuserpermits },
  { title: "User Notifications", image: tsusernotification },
  { title: "Admin Login", image: tsadminlogin },
  { title: "Admin Dashboard", image: tsadmindashboard },
];

export default function Projects() {
  const [tabIndex, setTabIndex] = useState(0);
  const [hotelIndex, setHotelIndex] = useState(0);
  const [crudIndex, setCrudIndex] = useState(0);
  const [trackingIndex, setTrackingIndex] = useState(0);

  const [modalImage, setModalImage] = useState<string | null>(null);
  const [modalTitle, setModalTitle] = useState("");

  const nextTab = () => setTabIndex((prev) => (prev + 1) % tabulationImages.length);
  const prevTab = () => setTabIndex((prev) => (prev - 1 + tabulationImages.length) % tabulationImages.length);

  const nextHotel = () => setHotelIndex((prev) => (prev + 1) % hotelImages.length);
  const prevHotel = () => setHotelIndex((prev) => (prev - 1 + hotelImages.length) % hotelImages.length);

  const nextCrud = () => setCrudIndex((prev) => (prev + 1) % crudImages.length);
  const prevCrud = () => setCrudIndex((prev) => (prev - 1 + crudImages.length) % crudImages.length);

  const nextTracking = () => setTrackingIndex((prev) => (prev + 1) % trackingImages.length);
  const prevTracking = () => setTrackingIndex((prev) => (prev - 1 + trackingImages.length) % trackingImages.length);

  return (
    <section id="projects" className="py-16">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Projects
      </h2>

      {/* ================= TABULATION PROJECT ================= */}
      <Card shadow className="p-6 mb-12">
        <h3 className="text-2xl font-bold mb-4 text-center">
          Bb. Sirak Dolores Turismo 2025 Tabulation System
        </h3>

        <div className="flex flex-col items-center">
          <img
            src={tabulationImages[tabIndex].image}
            alt={tabulationImages[tabIndex].title}
            className="w-[85%] md:w-[65%] lg:w-[60%] h-64 md:h-80 object-contain rounded-xl shadow-lg"
          />

          <p className="mt-3 text-lg font-medium text-center">
            {tabulationImages[tabIndex].title}
          </p>

          <div className="flex gap-6 mt-3 text-2xl">
            <a
              href="https://github.com/studyfirst143/login-crud-frontend"
              target="_blank"
              className="hover:text-gray-800"
            >
              <FaGithub />
            </a>
          </div>

          <div className="flex items-center gap-4 mt-4">
            <button
              onClick={prevTab}
              className="bg-gray-800 text-white rounded-full p-3 text-2xl"
            >
              &#8592;
            </button>

            <button
              onClick={() => {
                setModalImage(tabulationImages[tabIndex].image);
                setModalTitle(tabulationImages[tabIndex].title);
              }}
              className="px-5 py-2 bg-blue-600 text-white rounded"
            >
              View Image
            </button>

            <button
              onClick={nextTab}
              className="bg-gray-800 text-white rounded-full p-3 text-2xl"
            >
              &#8594;
            </button>
          </div>

          <p className="mt-6 text-center text-gray-600 max-w-3xl">
            A real-time scoring system built with PHP, MySQL, HTML, CSS, and
            JavaScript. Judges submit scores while admins manage candidates,
            judges, and results efficiently.
          </p>
        </div>
      </Card>

      {/* ================= HOTEL PROJECT ================= */}
      <Card shadow className="p-6 mb-12">
        <h3 className="text-2xl font-bold mb-4 text-center">
          AvidTurer Hotel Reservation System
        </h3>

        <div className="flex flex-col items-center">
          <img
            src={hotelImages[hotelIndex].image}
            alt={hotelImages[hotelIndex].title}
            className="w-[85%] md:w-[65%] lg:w-[60%] h-64 md:h-80 object-contain rounded-xl shadow-lg"
          />

          <p className="mt-3 text-lg font-medium text-center">
            {hotelImages[hotelIndex].title}
          </p>

          <div className="flex gap-6 mt-3 text-2xl">
            <a
              href="https://github.com/studyfirst143/MERN_HOTELRESERVATION.git"
              target="_blank"
              className="hover:text-gray-800"
            >
              <FaGithub />
            </a>

            <a
              href="https://avidturerhotels.vercel.app/"
              target="_blank"
              className="hover:text-blue-600"
            >
              <FaGlobe />
            </a>
          </div>

          <div className="flex items-center gap-4 mt-4">
            <button
              onClick={prevHotel}
              className="bg-gray-800 text-white rounded-full p-3 text-2xl"
            >
              &#8592;
            </button>

            <button
              onClick={() => {
                setModalImage(hotelImages[hotelIndex].image);
                setModalTitle(hotelImages[hotelIndex].title);
              }}
              className="px-5 py-2 bg-blue-600 text-white rounded"
            >
              View Image
            </button>

            <button
              onClick={nextHotel}
              className="bg-gray-800 text-white rounded-full p-3 text-2xl"
            >
              &#8594;
            </button>
          </div>

          <p className="mt-6 text-center text-gray-600 max-w-3xl">
            A full-stack hotel reservation system built with MERN, TypeScript,
            and MongoDB Atlas, supporting guest booking, admin management, and
            room monitoring.
          </p>
        </div>
      </Card>

      {/* ================= CRUD PROJECT ================= */}
      <Card shadow className="p-6 mb-12">
        <h3 className="text-2xl font-bold mb-4 text-center">
          Student CRUD Management System
        </h3>

        <div className="flex flex-col items-center">
          <img
            src={crudImages[crudIndex].image}
            alt={crudImages[crudIndex].title}
            className="w-[85%] md:w-[65%] lg:w-[60%] h-64 md:h-80 object-contain rounded-xl shadow-lg"
          />

          <p className="mt-3 text-lg font-medium text-center">
            {crudImages[crudIndex].title}
          </p>

          <div className="flex gap-6 mt-3 text-2xl">
            <a
              href="https://github.com/studyfirst143/MERN_LOGINCRUD.git"
              target="_blank"
              className="hover:text-gray-800"
            >
              <FaGithub />
            </a>

            <a
              href="https://judelogincrud.vercel.app"
              target="_blank"
              className="hover:text-blue-600"
            >
              <FaGlobe />
            </a>
          </div>

          <div className="flex items-center gap-4 mt-4">
            <button
              onClick={prevCrud}
              className="bg-gray-800 text-white rounded-full p-3 text-2xl"
            >
              &#8592;
            </button>

            <button
              onClick={() => {
                setModalImage(crudImages[crudIndex].image);
                setModalTitle(crudImages[crudIndex].title);
              }}
              className="px-5 py-2 bg-blue-600 text-white rounded"
            >
              View Image
            </button>

            <button
              onClick={nextCrud}
              className="bg-gray-800 text-white rounded-full p-3 text-2xl"
            >
              &#8594;
            </button>
          </div>

          <p className="mt-6 text-center text-gray-600 max-w-3xl">
            A simple CRUD system to manage student records, including login,
            registration, and modal-based record management. Built with React
            and Tailwind CSS.
          </p>
        </div>
      </Card>

      {/* ================= TRACKING SYSTEM PROJECT ================= */}
      <Card shadow className="p-6 mb-12">
        <h3 className="text-2xl font-bold mb-4 text-center">
          Building Permit Tracking System
        </h3>

        <div className="flex flex-col items-center">
          <img
            src={trackingImages[trackingIndex].image}
            alt={trackingImages[trackingIndex].title}
            className="w-[85%] md:w-[65%] lg:w-[60%] h-64 md:h-80 object-contain rounded-xl shadow-lg"
          />

          <p className="mt-3 text-lg font-medium text-center">
            {trackingImages[trackingIndex].title}
          </p>

           <div className="flex gap-6 mt-3 text-2xl">
            <a
              href="https://github.com/studyfirst143/PHP_TRACKINGSYSTEM.git"
              target="_blank"
              className="hover:text-gray-800"
            >
              <FaGithub />
            </a>

          
          </div>

          <div className="flex items-center gap-4 mt-4">
            <button
              onClick={prevTracking}
              className="bg-gray-800 text-white rounded-full p-3 text-2xl"
            >
              &#8592;
            </button>

            <button
              onClick={() => {
                setModalImage(trackingImages[trackingIndex].image);
                setModalTitle(trackingImages[trackingIndex].title);
              }}
              className="px-5 py-2 bg-blue-600 text-white rounded"
            >
              View Image
            </button>

            <button
              onClick={nextTracking}
              className="bg-gray-800 text-white rounded-full p-3 text-2xl"
            >
              &#8594;
            </button>
          </div>

          <p className="mt-6 text-center text-gray-600 max-w-3xl">
            A web-based information and building permit tracking system for the
            Municipal Engineering Office of Dolores, Eastern Samar. It allows
            citizens to submit permit requests, track application status, and
            receive notifications, while administrators manage records through
            an admin dashboard.
          </p>
        </div>
      </Card>

      {/* ================= MODAL ================= */}
      {modalImage && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          <div className="flex flex-col items-center w-full max-w-5xl">
            <img
              src={modalImage}
              alt={modalTitle}
              className="w-[95%] md:w-[70%] lg:w-[65%] object-contain rounded-xl shadow-2xl"
            />

            <p className="text-white text-xl mt-4">{modalTitle}</p>

            <button
              onClick={() => setModalImage(null)}
              className="mt-6 bg-red-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-red-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}