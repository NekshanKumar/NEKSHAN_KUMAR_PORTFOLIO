import React, { useCallback, useEffect, useRef, useState } from "react";
import "./chat.css";
import { AnimatePresence, motion } from "framer-motion";
import { HiChatBubbleLeftRight, HiXMark } from "react-icons/hi2";
import { ChatProvider } from "./ChatContext";
import ChatPanel from "./ChatPanel";
import Companion, { warmUp } from "../companion/Companion";
import face from "../../assets/avatar/nekshan-face.webp";
import Magnetic from "../common/Magnetic";

const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [touring, setTouring] = useState(null); // where on screen he comes from
  const meet = useRef(null);
  const [lang, setLang] = useState("en-US"); // "en-US" | "hi-IN"

  const startTour = useCallback(() => {
    const box = meet.current && meet.current.getBoundingClientRect();
    setOpen(false);
    setTouring({
      x: box ? box.left + box.width / 2 : window.innerWidth * 0.85,
      y: box ? box.top + box.height / 2 : window.innerHeight * 0.8,
    });
  }, []);
  const endTour = useCallback(() => setTouring(null), []);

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
    <ChatProvider onTour={startTour}>
      <div className="chat_widget">
        <AnimatePresence>
          {open && (
            <ChatPanel
              key="chat"
              lang={lang}
              onLangChange={setLang}
              onClose={() => setOpen(false)}
            />
          )}
          {touring && (
            <Companion
              key="tour"
              from={touring}
              lang={lang}
              onLangChange={setLang}
              onClose={endTour}
            />
          )}
        </AnimatePresence>

        {!touring && (
          <div className="chat_launchers">
            <Magnetic>
              <motion.button
                type="button"
                className={open ? "chat_launcher is-open" : "chat_launcher is-quiet"}
                onClick={() => setOpen((v) => !v)}
                aria-label={
                  open ? "Close chat" : "Chat by text"
                }
                whileTap={{ scale: 0.97 }}
              >
                {open ? <HiXMark /> : <HiChatBubbleLeftRight />}
                <span className="chat_launcher-label">
                  {open ? "Close" : "Chat"}
                </span>
              </motion.button>
            </Magnetic>

            {!open && (
              <button
                ref={meet}
                type="button"
                className="meet"
                onClick={startTour}
                onPointerEnter={warmUp}
                onFocus={warmUp}
                aria-label="Meet Nekshan: a spoken tour of this portfolio"
              >
                <span className="meet_window">
                  <img className="meet_face" src={face} alt="" />
                </span>
                <span className="meet_label">Talk to me</span>
              </button>
            )}
          </div>
        )}
      </div>
    </ChatProvider>
  );
};

export default ChatWidget;
