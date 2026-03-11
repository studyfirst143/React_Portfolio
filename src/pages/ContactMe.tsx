import React, { useState } from "react";  
import Card from "../components/Card";
import Input from "../components/Input";
import Button from "../components/Button";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import { FaFacebook, FaGithub, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const ContactMe = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !title || !message) {
      Swal.fire({
        icon: "warning",
        title: "Oops...",
        text: "Please fill all fields!",
      });
      return;
    }

    const templateParams = {
      from_name: name,
      from_email: email,
      title,
      message,
    };

    emailjs
      .send(
        "service_jgd3ono",
        "template_snho9vk",
        templateParams,
        "6534xIOkEpNooGGk5"
      )
      .then(
        () => {
          Swal.fire({
            icon: "success",
            title: "Sent!",
            text: "Message sent successfully!",
          });

          setName("");
          setEmail("");
          setTitle("");
          setMessage("");
        },
        () => {
          Swal.fire({
            icon: "error",
            title: "Failed",
            text: "Failed to send message, try again later.",
          });
        }
      );
  };

  return (
    <Card shadow id="contact" className="pt-16">

      <div className="flex flex-col items-center px-4">

        {/* TITLE */}
        <h2 className="text-2xl md:text-3xl font-bold mb-2">
          Contact Me
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-3 max-w-md text-center">
          Interested in working together or building a project?
          Feel free to send me a message. I am always open to discussing
          new opportunities and collaborations.
        </p>

        {/* STATUS */}
        <div className="flex flex-col items-center mb-6">

          <div className="flex items-center space-x-2 text-green-600 font-medium">
            <span className="text-lg">●</span>
            <span className="text-sm">
              Open to Work / Available for Opportunities
            </span>
          </div>

          <div className="flex items-center space-x-2 text-gray-500 text-sm mt-1">
            <FaMapMarkerAlt />
            <span>Taguig City, Metro Manila, Philippines</span>
          </div>

        </div>


        {/* FORM */}
        <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col gap-3">

          <Input
            label="Full Name"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Input
            label="Email Address"
            placeholder="Enter your email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            label="Title"
            placeholder="Message title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          {/* MESSAGE */}
          <div className="flex flex-col">
            <label className="mb-1 text-sm font-medium text-gray-700">
              Message
            </label>

            <textarea
              placeholder="Write your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none h-28"
            />
          </div>

          {/* SEND BUTTON */}
          <Button
            background="primary"
            type="submit"
            className="mt-2 text-sm"
          >
            Send Message
          </Button>


          {/* SOCIAL MEDIA */}
          <div className="flex flex-col items-center mt-5 space-y-2">

            <p className="text-gray-500 text-sm">
              Connect with me
            </p>

            <div className="flex space-x-6 text-2xl">

              <a
                href="https://www.facebook.com/ju.de.767140"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 transition"
              >
                <FaFacebook />
              </a>

              <a
                href="https://github.com/studyfirst143"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-800 hover:text-black transition"
              >
                <FaGithub />
              </a>

              <a
                href="mailto:judevillarante8@gmail.com"
                className="text-red-600 hover:text-red-800 transition"
              >
                <FaEnvelope />
              </a>

            </div>

          </div>

        </form>

      </div>

    </Card>
  );
};

export default ContactMe;