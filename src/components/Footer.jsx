import React from "react";
import { FaInstagram, FaXTwitter, FaLinkedin, FaGithub } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="w-full bg-black-100/55 text-white flex flex-col items-center py-4">
      <div className="mb-2 text-center text-sm opacity-80">
        &copy; {new Date().getFullYear()} Ajaz Nazir Bhat. All rights reserved.
      </div>
      <div className="flex justify-center gap-6">
        <a
          href="https://www.instagram.com/bhatt_aijaaaz?igsh=bDVpNGc0ZzE4cDFh/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram size={24} />
        </a>
        <a
          href="https://x.com/bhatt_aijaaaz?t=O0VXmqLpLk-UaGQ9bVPzOg&s=09"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaXTwitter size={24} />
        </a>
        <a
          href="https://www.linkedin.com/in/ajaznazir/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin size={24} />
        </a>
        <a
          href="https://github.com/ajazn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub size={24} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
