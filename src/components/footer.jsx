import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative px-10 py-14 bg-gradient-to-r from-black via-[#12001a] to-black overflow-hidden">
      
      {/* Purple Glow */}
      <div className="absolute right-20 top-1/2 -translate-y-1/2 w-80 h-80 bg-purple-600 blur-[130px] opacity-40" />

      {/* Top Row */}
      <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Logo */}
        <h2 className="text-white text-2xl font-bold">
          NFT<span className="text-purple-500">me</span>
        </h2>

        {/* Navigation */}
        <nav className="flex gap-8 text-gray-300 text-sm">
          <a href="#" className="hover:text-white">Explore</a>
          <a href="#" className="hover:text-white">Marketplace</a>
          <a href="#" className="hover:text-white">Artists</a>
          <a href="#" className="hover:text-white">Contact</a>
        </nav>

        {/* Social Icons */}
        <div className="flex gap-4">
          <SocialIcon icon={<FaFacebookF />} />
          <SocialIcon icon={<FaTwitter />} />
          <SocialIcon icon={<FaInstagram />} />
        </div>
      </div>

      {/* Divider */}
      <div className="my-10 h-px bg-gray-700" />

      {/* Bottom Row */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-gray-400 text-sm">
        <p>Privacy policy</p>

        <p>
          Copyright © Kurt Daniel 2022. All Rights Reserved.
        </p>

        <p>Terms of service</p>
      </div>
    </footer>
  );
};

const SocialIcon = ({ icon }) => {
  return (
    <div className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-600 text-white hover:bg-purple-600 hover:border-purple-600 transition cursor-pointer">
      {icon}
    </div>
  );
};

export default Footer;
