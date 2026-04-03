import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import {
  Menu,
  X,
  Bell,
  Moon,
  Sun,
  LogIn,
  Zap,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { setOpenSidebar } from "../redux/slices/authSlice";

const Navbar = () => {
  const logoUrl =
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRVO-O5epUSvXueGJb8lo2d2rJ5FsznjP2vQ&s";
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [hasNotifications, setHasNotifications] = useState(true);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Mock notifications
  const notifications = [
    { id: 1, text: "New task assigned to you", time: "5m ago" },
    { id: 2, text: "Task 'Design System' marked complete", time: "1h ago" },
    { id: 3, text: "Team invited you to project", time: "2h ago" },
  ];

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "About", href: "#about" },
  ];

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const isDark = theme === "dark";

  return (
    <>
      {/* Main Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? isDark
              ? "bg-[#0B1220]/80 backdrop-blur-xl border-b border-white/5 shadow-2xl"
              : "bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-lg"
            : isDark
            ? "bg-[#0B1220]"
            : "bg-white"
        }`}
      >
        <div className="w-full px-3 sm:px-4 lg:px-6">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Left: Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="flex-shrink-0"
            >
              <Link
                to="/"
                className="flex items-center justify-start gap-2.5 lg:gap-3 group cursor-pointer"
              >
                {/* Logo Image */}
                <div className="relative w-11 h-11 md:w-12 md:h-12 rounded-lg shadow-lg group-hover:shadow-xl group-hover:shadow-blue-500/40 transition-all duration-300 overflow-hidden border border-white/20">
                  <img
                    src={logoUrl}
                    alt="Taskify logo"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                
                {/* Logo Text */}
                <div className="flex flex-col items-start justify-center">
                  <span
                    className={`font-black text-lg md:text-xl lg:text-2xl leading-tight transition-colors duration-300 ${
                      isDark ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Taskify
                  </span>
                  <span className="text-xs md:text-sm font-medium bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                    Premium Task Manager
                  </span>
                </div>
              </Link>
            </motion.div>

            {/* Center: Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  whileHover={{ scale: 1.05 }}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors duration-300 group ${
                    isDark
                      ? "text-gray-300 hover:text-white"
                      : "text-gray-700 hover:text-gray-900"
                  }`}
                >
                  {link.name}
                  {/* Underline animation */}
                  <span
                    className={`absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-blue-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}
                  ></span>
                </motion.a>
              ))}
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">
              {/* Theme Toggle */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleTheme}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  isDark
                    ? "bg-white/10 hover:bg-white/15 text-yellow-300"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                }`}
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <Sun size={20} />
                ) : (
                  <Moon size={20} />
                )}
              </motion.button>

              {/* Notifications */}
              <div className="relative hidden sm:block">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setNotificationOpen(!notificationOpen)}
                  className={`p-2 rounded-lg transition-all duration-300 relative ${
                    isDark
                      ? "bg-white/10 hover:bg-white/15 text-gray-300 hover:text-white"
                      : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                  }`}
                  aria-label="Notifications"
                >
                  <Bell size={20} />
                  {hasNotifications && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-1 right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"
                    ></motion.span>
                  )}
                </motion.button>

                {/* Notification Dropdown */}
                <AnimatePresence>
                  {notificationOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className={`absolute right-0 mt-2 w-72 rounded-xl shadow-2xl overflow-hidden ${
                        isDark
                          ? "bg-[#1E293B] border border-white/10"
                          : "bg-white border border-gray-200"
                      }`}
                    >
                      <div
                        className={`px-4 py-3 border-b ${
                          isDark ? "border-white/10" : "border-gray-200"
                        }`}
                      >
                        <h3
                          className={`font-semibold ${
                            isDark ? "text-white" : "text-gray-900"
                          }`}
                        >
                          Notifications
                        </h3>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.map((notif) => (
                          <motion.div
                            key={notif.id}
                            whileHover={{ scale: 1.02 }}
                            className={`px-4 py-3 border-b cursor-pointer transition-colors ${
                              isDark
                                ? "border-white/5 hover:bg-white/5"
                                : "border-gray-100 hover:bg-gray-50"
                            }`}
                          >
                            <p
                              className={`text-sm font-medium ${
                                isDark ? "text-white" : "text-gray-900"
                              }`}
                            >
                              {notif.text}
                            </p>
                            <p
                              className={`text-xs mt-1 ${
                                isDark ? "text-gray-400" : "text-gray-500"
                              }`}
                            >
                              {notif.time}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Login Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/log-in")}
                className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  isDark
                    ? "border border-white/20 text-gray-300 hover:text-white hover:border-white/40 hover:bg-white/5"
                    : "border border-gray-300 text-gray-700 hover:text-gray-900 hover:border-gray-400 hover:bg-gray-50"
                }`}
                aria-label="Login"
              >
                <LogIn size={18} />
                <span className="hidden md:inline">Log in</span>
              </motion.button>

              {/* Get Started Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/sign-up")}
                className="hidden sm:flex items-center gap-2 px-5 py-2 rounded-lg font-medium text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-blue-500/30"
              >
                <Zap size={18} />
                <span className="hidden md:inline">Get started</span>
              </motion.button>

              {/* Mobile Menu Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`lg:hidden p-2 rounded-lg transition-all duration-300 ${
                  isDark
                    ? "bg-white/10 hover:bg-white/15 text-white"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-900"
                }`}
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className={`fixed left-0 top-16 h-screen w-64 z-40 ${
              isDark ? "bg-[#0B1220]" : "bg-white"
            } border-r ${isDark ? "border-white/10" : "border-gray-200"}`}
          >
            {/* Mobile Navigation Links */}
            <div className="flex flex-col p-4 gap-1">
              {navLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  whileHover={{ x: 4 }}
                  className={`px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                    isDark
                      ? "text-gray-300 hover:text-white hover:bg-white/10"
                      : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>

            <div className={`border-t ${isDark ? "border-white/10" : "border-gray-200"}`}></div>

            {/* Mobile Actions */}
            <div className="p-4 space-y-3">
              {/* Mobile Notifications */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                  isDark
                    ? "bg-white/10 text-gray-300 hover:text-white hover:bg-white/15"
                    : "bg-gray-100 text-gray-700 hover:text-gray-900 hover:bg-gray-200"
                }`}
                onClick={() => {
                  setNotificationOpen(!notificationOpen);
                  setIsOpen(false);
                }}
              >
                <Bell size={20} />
                <span>Notifications</span>
              </motion.button>

              {/* Mobile Login */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  navigate("/log-in");
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                  isDark
                    ? "border border-white/20 text-gray-300 hover:text-white hover:bg-white/5"
                    : "border border-gray-300 text-gray-700 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                <LogIn size={20} />
                <span>Log in</span>
              </motion.button>

              {/* Mobile Get Started */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  navigate("/sign-up");
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-2 px-4 py-3 rounded-lg font-medium text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-lg"
              >
                <Zap size={20} />
                <span>Get started</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay for mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 lg:hidden bg-black/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Spacer */}
      <div className="h-16 md:h-20"></div>
    </>
  );
};

export default Navbar;
