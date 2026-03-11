import { FaFacebook, FaGithub, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10">

      <div className="container mx-auto px-6">

        {/* TOP SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8">

          {/* Developer Info */}
          <div className="text-center md:text-left max-w-sm">
            <h2 className="text-xl font-semibold tracking-wide">
              Jude Igdalino Villarante
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              Full Stack Web Developer passionate about building modern
              and scalable web applications.
            </p>

            {/* Address */}
            <div className="flex items-center justify-center md:justify-start space-x-2 mt-3 text-gray-400">
              <FaMapMarkerAlt />
              <span className="text-sm">
                Taguig City, Metro Manila, Philippines
              </span>
            </div>

            {/* Work Status */}
            <p className="mt-2 text-green-400 text-sm font-medium">
              ● Open to Work / Available for Opportunities
            </p>
          </div>


          {/* Contact Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Facebook */}
            <div className="flex items-center space-x-2 hover:text-blue-500 transition">
              <FaFacebook className="text-xl"/>
              <a
                href="https://www.facebook.com/ju.de.767140"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm"
              >
                Jude Villarante
              </a>
            </div>

            {/* Gmail */}
            <div className="flex items-center space-x-2 hover:text-red-500 transition">
              <FaEnvelope className="text-xl"/>
              <a
                href="mailto:judevillarante8@gmail.com"
                className="text-sm"
              >
                judevillarante8@gmail.com
              </a>
            </div>

            {/* Phone */}
            <div className="flex items-center space-x-2 hover:text-green-400 transition">
              <FaPhone className="text-xl"/>
              <a
                href="tel:+639106418182"
                className="text-sm"
              >
                +63 910 641 8182
              </a>
            </div>

            {/* GitHub */}
            <div className="flex items-center space-x-2 hover:text-gray-400 transition">
              <FaGithub className="text-xl"/>
              <a
                href="https://github.com/studyfirst143"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm"
              >
                github.com/studyfirst143
              </a>
            </div>

          </div>

        </div>


        {/* DIVIDER */}
        <div className="border-t border-gray-700 mt-8 pt-4">

          {/* Copyright */}
          <p className="text-center text-gray-500 text-xs">
            © {new Date().getFullYear()} Jude Igdalino Villarante — Full Stack Web Developer
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;