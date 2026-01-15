import React from 'react';

function Footer() {
  return (
    <footer className="bg-black text-white border-t border-gray-700 px-6 py-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <p className="text-gray-400 text-sm">© 2026 Event Manager. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="text-gray-400 hover:text-white text-sm">Privacy Policy</a>
          <a href="#" className="text-gray-400 hover:text-white text-sm">Terms of Service</a>
          <a href="#" className="text-gray-400 hover:text-white text-sm">Contact</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;