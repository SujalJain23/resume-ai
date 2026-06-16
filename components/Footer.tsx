import { FaGithub, FaTwitter, FaHeart } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-purple-500/20 bg-dark-primary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400 flex items-center gap-1">
            Made with <FaHeart size={14} className="text-pink-500" /> for Indian job seekers
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1">
              <FaGithub size={14} /> GitHub
            </a>
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1">
              <FaTwitter size={14} /> Twitter
            </a>
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Terms</a>
          </div>
        </div>
        <p className="text-xs text-gray-600 text-center mt-4">
          © {new Date().getFullYear()} Resume AI. All rights reserved.
        </p>
      </div>
    </footer>
  );
}