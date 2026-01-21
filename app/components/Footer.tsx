// Footer.jsx
import { Github, Linkedin, Twitter, Mail, Facebook, Instagram } from "lucide-react";
import { Twinkle_Star } from "next/font/google";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        {/* Logo / Name */}
        <div className="mb-4 md:mb-0">
          <h1 className="text-2xl font-bold text-white font-[font300]">Amman Shabir</h1>
        </div>

        {/* Social Links */}
        <div className="flex space-x-6 mb-4 md:mb-0">
          <a href="https://x.com/amaan_shab59136" target="_blank" rel="noopener noreferrer" className="hover:text-purple-500 transition">
            <Twitter size={24} />
          </a>
          <a href="https://web.facebook.com/profile.php?id=61586160315508" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition">
            <Facebook size={24} />
          </a>
          <a href="https://www.linkedin.com/in/amaan-shabir-55a2b53a5//" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition">
            <Linkedin size={24} />
          </a>
          <a href="https://www.instagram.com/moonwebsiteads/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition">
            <Instagram size={24} />
          </a>
         
          <a href="mailto:ceo@amaanshabir.info" className="hover:text-green-400 transition">
            <Mail size={24} />
          </a>
        </div>

        {/* Contact Info */}
        <div className="text-gray-400 text-center md:text-right">
          <p className="font-[font300]">Email: ceo@amaanshabir.info</p>
          <p className="font-[font300]">Phone: +92 03275050250</p>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-gray-800 mt-6 pt-4 text-center text-gray-500 text-sm font-[font300]">
        &copy; {new Date().getFullYear()} Faiz. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
