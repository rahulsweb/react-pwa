import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const Toast = ({ message, type, visible }) => {
  const bgColor =
    type === "offline"
      ? "bg-red-500"
      : type === "online"
      ? "bg-green-500"
      : "bg-gray-500";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4 }}
className={`${bgColor} fixed bottom-6 left-1/2 -translate-x-1/2 text-white px-5 py-3 rounded-2xl shadow-xl text-sm font-medium tracking-wide`}
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
