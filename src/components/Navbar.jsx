import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);

  return (
    <>
      <nav
        className="
          fixed top-4 left-1/2 -translate-x-1/2
          w-[90%] max-w-5xl
          z-50
          transition-all duration-300
          bg-slate-950/40 backdrop-blur-lg
          border border-slate-800
          rounded-full shadow-lg hover:shadow-blue-500/10
        "
      >
        <div className="flex items-center justify-between px-4 sm:px-6 h-14 sm:h-16">
          
          {/* Logo */}
          <div className="flex items-center space-x-2 group cursor-pointer">
            <img
              src="/src/assets/logo.png"
              alt="Logo"
              className="w-8 h-8"
            />
            <span className="text-lg sm:text-xl font-medium">
              <span className="text-white">Code</span>
              <span className="text-blue-400">Flow</span>
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <a
              href="#features"
              className="text-gray-300 hover:text-white text-sm lg:text-base transition"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-gray-300 hover:text-white text-sm lg:text-base transition"
            >
              Pricing
            </a>
            <a
              href="#testimonials"
              className="text-gray-300 hover:text-white text-sm lg:text-base transition"
            >
              Testimonials
            </a>
          </div>

          {/* Mobile Button */}
          <button
            className="md:hidden p-2 text-gray-300 hover:text-white transition"
            onClick={() =>
              setMobileMenuIsOpen((prev) => !prev)
            }
          >
            {mobileMenuIsOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuIsOpen && (
        <div
          className="
            fixed top-20 left-1/2 -translate-x-1/2
            w-[90%] max-w-5xl
            z-40
            md:hidden
            bg-slate-950/90 backdrop-blur-xl
            border border-slate-800
            rounded-2xl shadow-lg
            animate-in slide-in-from-top duration-300
          "
        >
          <div className="px-4 py-4 space-y-4">
            <a
              href="#features"
              onClick={() => setMobileMenuIsOpen(false)}
              className="block text-gray-300 hover:text-white transition"
            >
              Features
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileMenuIsOpen(false)}
              className="block text-gray-300 hover:text-white transition"
            >
              Pricing
            </a>
            <a
              href="#testimonials"
              onClick={() => setMobileMenuIsOpen(false)}
              className="block text-gray-300 hover:text-white transition"
            >
              Testimonials
            </a>
          </div>
        </div>
      )}
    </>
  );
}