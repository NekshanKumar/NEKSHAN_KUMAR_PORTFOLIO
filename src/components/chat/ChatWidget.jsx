import React, { useEffect, useState } from "react";
import "./chat.css";
import { AnimatePresence, motion } from "framer-motion";
import { HiSparkles, HiXMark } from "react-icons/hi2";
import { ChatProvider } from "./ChatContext";
import ChatPanel from "./ChatPanel";
import Magnetic from "../common/Magnetic";

const ChatWidget = () => {
  const [open, setOpen] = useState(false);

  // Esc closes the panel, matching dialog conventions.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <ChatProvider>
      <div className="chat_widget">
        <AnimatePresence>
          {open && <ChatPanel onClose={() => setOpen(false)} />}
        </AnimatePresence>

        <Magnetic>
          <motion.button
            type="button"
            className={open ? "chat_launcher is-open" : "chat_launcher"}
            onClick={() => setOpen((v) => !v)}
            aria-label={
              open ? "Close NIKS AI" : "Ask NIKS AI about this portfolio"
            }
            whileTap={{ scale: 0.97 }}
          >
            {open ? <HiXMark /> : <HiSparkles />}
            <span className="chat_launcher-label">
              {open ? "Close" : "Ask NIKS AI"}
            </span>
          </motion.button>
        </Magnetic>
      </div>
    </ChatProvider>
  );
};

export default ChatWidget;
