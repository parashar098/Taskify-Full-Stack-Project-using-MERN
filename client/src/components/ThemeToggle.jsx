import { motion } from "framer-motion";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import { useTheme } from "../context/ThemeContext";

const ThemeToggle = ({ className = "" }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.03 }}
      onClick={toggleTheme}
      className={`flex items-center gap-2 px-3 py-2 rounded-full border border-white/20 bg-white/20 dark:bg-black/20 backdrop-blur text-sm font-semibold text-slate-800 dark:text-gray-100 shadow-lg hover:shadow-xl transition ${className}`}
      aria-label='Toggle theme'
    >
      {theme === "dark" ? (
        <>
          <MdLightMode /> Light
        </>
      ) : (
        <>
          <MdDarkMode /> Dark
        </>
      )}
    </motion.button>
  );
};

export default ThemeToggle;
