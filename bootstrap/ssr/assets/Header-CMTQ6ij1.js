import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import React, { useState, useRef, useCallback, useEffect, useMemo } from "react";
import axios from "axios";
import { AiOutlineReload, AiOutlineClose, AiOutlineMessage, AiOutlineComment, AiOutlineSend, AiOutlineMail, AiFillInstagram, AiFillYoutube, AiOutlineDown, AiOutlineMenu } from "react-icons/ai";
import { BiLogoTiktok } from "react-icons/bi";
import { BsWhatsapp, BsPhone, BsFacebook, BsQuestionCircle, BsPerson, BsBriefcase, BsShop, BsCalculator, BsFileEarmarkText, BsChatDots, BsBoxes, BsTag, BsBuilding } from "react-icons/bs";
import { Link, usePage } from "@inertiajs/react";
import { FaRobot, FaTools, FaRegNewspaper } from "react-icons/fa";
import { AnimatePresence, motion } from "framer-motion";
import { r as routeApi } from "./index-DJUNAe3r.js";
import { toast } from "react-toastify";
import { a as useStateChatToggle, b as useLoggedUser } from "./stateForm-Bu3iJ9Yg.js";
import { FaDownload } from "react-icons/fa6";
import { RiCustomerService2Line } from "react-icons/ri";
import { FiShield, FiCpu, FiMessageCircle, FiCoffee, FiRefreshCw, FiShoppingCart, FiFileText, FiPackage, FiDollarSign, FiUsers, FiShoppingBag, FiMessageSquare, FiVideo, FiCreditCard, FiMapPin, FiGlobe, FiCalendar, FiBarChart2, FiTruck, FiActivity, FiSmile, FiBookOpen, FiHome, FiCode, FiLayers } from "react-icons/fi";
const SIGESC_ADMIN_URL = "https://admin.sisgesc.net";
const SIGESC_MARKETPLACE_URL = "https://marketplace.sisgesc.net";
const SIGESC_MARKETPLACE_HOME_URL = `${SIGESC_MARKETPLACE_URL}/marketplace`;
const SIGESC_WHATSAPP_DIGITS = "244929147445";
const SIGESC_WHATSAPP_DISPLAY = "+244 929 147 445";
const SIGESC_WHATSAPP_URL = `https://wa.me/${SIGESC_WHATSAPP_DIGITS}?text=${encodeURIComponent(
  "Olá, vim do site sisgesc.net e gostava de falar com a equipa SIGESC."
)}`;
const SIGESC_GETTING_STARTED_URL = `${SIGESC_ADMIN_URL}/getting-started`;
const SIGESC_ADMIN_LOGIN_URL = `${SIGESC_ADMIN_URL}/auth/login`;
const SIGESC_AGT_CERT_NUMBER = "FE/323/AGT/2026";
const SIGESC_AGT_CERT_LABEL = "Software certificado AGT";
const CHAT_STORAGE_KEY = "chat_conversations";
const MESSAGE_LIMIT = 50;
const END_CHAT_MESSAGE = "End of chat.";
function linkifyMessage(text) {
  const parts = text.split(/(https?:\/\/[^\s]+)/g);
  return parts.map((part, index) => {
    if (/^https?:\/\//.test(part)) {
      const isWa = /wa\.me\//i.test(part);
      return /* @__PURE__ */ jsx(
        "a",
        {
          href: part,
          target: "_blank",
          rel: "noopener noreferrer",
          className: isWa ? "mt-1 inline-flex items-center gap-1.5 break-all font-semibold text-emerald-700 underline underline-offset-2" : "break-all font-medium text-sky-700 underline underline-offset-2",
          children: isWa ? /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx(BsWhatsapp, { className: "inline shrink-0" }),
            "Abrir WhatsApp"
          ] }) : part
        },
        `${part}-${index}`
      );
    }
    return /* @__PURE__ */ jsx(React.Fragment, { children: part }, index);
  });
}
const ChatComponent = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isEnding, setIsEnding] = useState(false);
  const [hasUnreadMessages, setHasUnreadMessages] = useState(false);
  const [chatEnded, setChatEnded] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [whatsapp, setWhatsapp] = useState({
    display: SIGESC_WHATSAPP_DISPLAY,
    url: SIGESC_WHATSAPP_URL
  });
  const sessionChat = useRef("");
  const [conversations, setConversations] = useState([]);
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const inputRef = useRef(null);
  const { stateToggleChat, setStateToggleChat } = useStateChatToggle();
  const { RouteGet, RoutePost } = routeApi();
  const chatUserType = useRef("");
  const loadFromStorage = useCallback(() => {
    try {
      const stored = localStorage.getItem(CHAT_STORAGE_KEY);
      if (stored) {
        const data = JSON.parse(stored);
        if (data.session === sessionChat.current) {
          setConversations(data.conversations || []);
          const hasEndChatMessage = data.conversations.some(
            (msg) => msg.message === END_CHAT_MESSAGE
          );
          if (hasEndChatMessage) {
            setChatEnded(true);
          }
          return data.conversations || [];
        }
      }
    } catch (error) {
      console.error("Erro ao carregar do localStorage:", error);
    }
    return [];
  }, []);
  const saveToStorage = useCallback((newConversations) => {
    var _a;
    try {
      const storageData = {
        session: sessionChat.current,
        userType: chatUserType.current,
        conversations: newConversations,
        lastUpdated: (/* @__PURE__ */ new Date()).toISOString(),
        hasMore: newConversations.length >= MESSAGE_LIMIT,
        lastMessageId: ((_a = newConversations[0]) == null ? void 0 : _a.id) || 0
      };
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(storageData));
    } catch (error) {
      console.error("Erro ao salvar no localStorage:", error);
    }
  }, []);
  const clearChatData = useCallback(() => {
    localStorage.removeItem("chatSession");
    localStorage.removeItem("chatUser");
    localStorage.removeItem(CHAT_STORAGE_KEY);
    setConversations([]);
    setHasUnreadMessages(false);
    setChatEnded(false);
    setIsTyping(false);
    sessionChat.current = "";
  }, []);
  const upsertMessages = useCallback(
    (incoming) => {
      const list = Array.isArray(incoming) ? incoming : [incoming];
      setConversations((prev) => {
        const map = new Map(prev.map((m) => [m.id, m]));
        list.forEach((m) => {
          if (m == null ? void 0 : m.id)
            map.set(m.id, m);
        });
        const next = Array.from(map.values()).sort((a, b) => a.id - b.id);
        saveToStorage(next);
        if (next.some((m) => m.message === END_CHAT_MESSAGE)) {
          setChatEnded(true);
        }
        return next;
      });
    },
    [saveToStorage]
  );
  useEffect(() => {
    const url = new URL(window.location.href);
    const chatSession = url.searchParams.get("session");
    if (chatSession) {
      localStorage.setItem("chatSession", chatSession);
      localStorage.setItem("chatUser", "support");
      localStorage.removeItem("chat_conversations");
      void toggleChat();
    }
    if (stateToggleChat === true) {
      void toggleChat();
    }
  }, [stateToggleChat]);
  const setupStorageSync = useCallback(() => {
    const handleStorageChange = (e) => {
      if (e.key === CHAT_STORAGE_KEY && e.newValue !== e.oldValue) {
        if (!e.newValue) {
          clearChatData();
          setIsOpen(false);
          toast.info("Chat encerrado em outra aba");
        }
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [clearChatData]);
  const playNotificationSound = useCallback(() => {
    try {
      const context = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = context.createOscillator();
      const gainNode = context.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(context.destination);
      oscillator.frequency.value = 800;
      oscillator.type = "sine";
      gainNode.gain.setValueAtTime(0.25, context.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.25);
      oscillator.start(context.currentTime);
      oscillator.stop(context.currentTime + 0.25);
    } catch {
    }
  }, []);
  const processNewMessage = useCallback(
    (newMessage) => {
      if (!(newMessage == null ? void 0 : newMessage.id))
        return;
      upsertMessages(newMessage);
      if (newMessage.message === END_CHAT_MESSAGE) {
        playNotificationSound();
        if (isOpen)
          toast.info("Chat encerrado");
        return;
      }
      if (newMessage.user === "support") {
        playNotificationSound();
        setIsTyping(false);
        if (!isOpen) {
          setIsOpen(true);
          setHasUnreadMessages(false);
        }
      } else if (!isOpen) {
        setHasUnreadMessages(true);
      }
    },
    [isOpen, playNotificationSound, upsertMessages]
  );
  const applyAssistantMeta = (payload) => {
    var _a;
    const wa = (_a = payload == null ? void 0 : payload.assistant) == null ? void 0 : _a.whatsapp;
    if ((wa == null ? void 0 : wa.url) && (wa == null ? void 0 : wa.display)) {
      setWhatsapp({ display: wa.display, url: wa.url, digits: wa.digits });
    }
  };
  const startNewChat = async () => {
    var _a;
    setIsLoading(true);
    try {
      const response = await RouteGet("/new-chat");
      const responseData = response.data;
      applyAssistantMeta(responseData);
      localStorage.setItem("chatUser", responseData.user);
      localStorage.setItem("chatSession", responseData.session);
      sessionChat.current = responseData.session;
      if ((_a = responseData.data) == null ? void 0 : _a.conversations) {
        const recentMessages = responseData.data.conversations.slice(-MESSAGE_LIMIT);
        setConversations(recentMessages);
        saveToStorage(recentMessages);
      } else {
        setConversations([]);
        saveToStorage([]);
      }
      setChatEnded(false);
      setHasUnreadMessages(false);
    } catch (err) {
      console.error("Erro ao iniciar novo chat:", err);
      toast.error("Erro ao iniciar novo chat. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    if (localStorage.getItem("chatSession")) {
      sessionChat.current = localStorage.getItem("chatSession") || "";
      setConversations(loadFromStorage());
    }
    setupStorageSync();
  }, [loadFromStorage, setupStorageSync]);
  useEffect(() => {
    if (isOpen && messagesEndRef.current) {
      const id = window.setTimeout(() => {
        var _a;
        (_a = messagesEndRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
      }, 80);
      return () => window.clearTimeout(id);
    }
    chatUserType.current = localStorage.getItem("chatUser") || "";
  }, [conversations, isOpen, isTyping]);
  useEffect(() => {
    if (!sessionChat.current || chatEnded || !window.Echo)
      return;
    const channel = window.Echo.channel(`Chat.${sessionChat.current}`);
    channel.listen(".chat.conversation", (e) => {
      if (e.message)
        processNewMessage(e.message);
    }).error((error) => {
      console.error("Erro no canal:", error);
    });
    return () => {
      window.Echo.leave(`Chat.${sessionChat.current}`);
    };
  }, [sessionChat.current, processNewMessage, chatEnded]);
  useEffect(() => {
    if (!isOpen)
      return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);
  const toggleChat = async () => {
    var _a;
    if (chatEnded) {
      clearChatData();
      setIsOpen(false);
      return;
    }
    if (!isOpen) {
      setIsLoading(true);
      try {
        const response = await RouteGet(
          `/new-chat/${localStorage.getItem("chatSession") || ""}`
        );
        const responseData = response.data;
        applyAssistantMeta(responseData);
        if (!localStorage.getItem("chatUser")) {
          localStorage.setItem("chatUser", responseData.user);
        }
        localStorage.setItem("chatSession", responseData.session);
        sessionChat.current = responseData.session;
        if ((_a = responseData.data) == null ? void 0 : _a.conversations) {
          const recentMessages = responseData.data.conversations.slice(-MESSAGE_LIMIT);
          setConversations(recentMessages);
          const hasEndChatMessage = recentMessages.some(
            (msg) => msg.message === END_CHAT_MESSAGE
          );
          if (hasEndChatMessage) {
            setChatEnded(true);
          } else {
            saveToStorage(recentMessages);
          }
        } else {
          setConversations([]);
          saveToStorage([]);
        }
        setHasUnreadMessages(false);
        window.setTimeout(() => {
          var _a2;
          return (_a2 = inputRef.current) == null ? void 0 : _a2.focus();
        }, 250);
      } catch (err) {
        console.error("Erro ao carregar chat:", err);
        toast.error("Erro ao carregar o chat. Tente novamente.");
      } finally {
        setIsLoading(false);
      }
    } else {
      setHasUnreadMessages(false);
    }
    setIsOpen(!isOpen);
  };
  const handleSendMessage = async (e) => {
    var _a, _b;
    e == null ? void 0 : e.preventDefault();
    if (!message.trim() || isSending || chatEnded)
      return;
    const text = message.trim();
    setMessage("");
    setIsSending(true);
    setIsTyping(true);
    try {
      const response = await RoutePost(`/chat-conversation/${sessionChat.current}`, {
        message: text,
        session: sessionChat.current,
        user: localStorage.getItem("chatUser") || "user"
      });
      applyAssistantMeta(response.data);
      const batch = [];
      if ((_a = response.data) == null ? void 0 : _a.user_message)
        batch.push(response.data.user_message);
      if ((_b = response.data) == null ? void 0 : _b.assistant_message)
        batch.push(response.data.assistant_message);
      if (batch.length)
        upsertMessages(batch);
    } catch (err) {
      console.error("Erro ao enviar mensagem:", err);
      toast.error("Erro ao enviar mensagem. Tente novamente.");
      setMessage(text);
    } finally {
      setIsSending(false);
      setIsTyping(false);
    }
  };
  const handleEndChat = async () => {
    if (chatEnded)
      return;
    setIsEnding(true);
    try {
      const response = await RoutePost(`/chat-end`, {
        session: sessionChat.current,
        user: localStorage.getItem("chatUser") || "user"
      });
      if (response.data.type === "success") {
        setChatEnded(true);
        toast.success(response.data.message || "Chat encerrado", { position: "top-right" });
        if (window.Echo)
          window.Echo.leave(`Chat.${sessionChat.current}`);
      }
    } catch (err) {
      console.error("Erro ao terminar chat:", err);
      toast.error("Erro ao terminar o chat. Tente novamente.");
    } finally {
      setIsEnding(false);
    }
  };
  const handleCloseChat = () => {
    if (chatEnded)
      clearChatData();
    setStateToggleChat(false);
    setIsOpen(false);
  };
  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString("pt-AO", { hour: "2-digit", minute: "2-digit" });
  };
  const visibleMessages = useMemo(
    () => conversations.filter((m) => m.message !== END_CHAT_MESSAGE || chatEnded),
    [conversations, chatEnded]
  );
  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void handleSendMessage();
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "pointer-events-none fixed inset-x-0 bottom-0 z-[70] flex justify-end p-3 sm:p-5", children: [
    /* @__PURE__ */ jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsxs(
      motion.div,
      {
        role: "dialog",
        "aria-label": "Assistente SIGESC",
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 24 },
        transition: { duration: 0.22 },
        className: "pointer-events-auto flex w-full flex-col overflow-hidden border border-slate-200/80 bg-[#f7fafb] text-[#12202a] shadow-[0_24px_80px_-28px_rgba(8,47,56,.55)] sm:max-w-[26rem]",
        style: {
          height: "min(100dvh - 1rem, 40rem)",
          maxHeight: "calc(100dvh - 1rem)",
          "--chat-ink": "#12202a",
          "--chat-deep": "#0c3d4a",
          "--chat-accent": "#0d9488"
        },
        children: [
          /* @__PURE__ */ jsxs("header", { className: "shrink-0 bg-[var(--chat-deep)] px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] text-white sm:px-5", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-3", children: [
              /* @__PURE__ */ jsx("div", { className: "min-w-0", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsx("span", { className: "inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15", children: /* @__PURE__ */ jsx(FaRobot, { className: "text-lg text-teal-200" }) }),
                /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsx("h3", { className: "truncate text-base font-semibold leading-tight", children: chatEnded ? "Conversa encerrada" : "Assistente SIGESC" }),
                  /* @__PURE__ */ jsx("p", { className: "truncate text-sm text-white/70", children: chatEnded ? "Pode iniciar outra conversa" : isTyping ? "A escrever…" : "Respostas sobre o software" })
                ] })
              ] }) }),
              /* @__PURE__ */ jsxs("div", { className: "flex shrink-0 items-center gap-1", children: [
                !chatEnded && /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: handleEndChat,
                    disabled: isEnding,
                    className: "rounded-md px-2.5 py-2 text-sm text-white/85 transition hover:bg-white/10 disabled:opacity-50",
                    children: isEnding ? /* @__PURE__ */ jsx(AiOutlineReload, { className: "animate-spin" }) : "Encerrar"
                  }
                ),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: handleCloseChat,
                    "aria-label": "Fechar chat",
                    className: "rounded-md p-2 text-white/90 transition hover:bg-white/10",
                    children: /* @__PURE__ */ jsx(AiOutlineClose, { className: "text-lg" })
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxs(
              "a",
              {
                href: whatsapp.url,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "mt-3 flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-3 py-2.5 text-base font-semibold text-[#052e16] transition hover:bg-[#2fe472]",
                children: [
                  /* @__PURE__ */ jsx(BsWhatsapp, { className: "text-xl" }),
                  "WhatsApp ",
                  whatsapp.display
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs(
            "div",
            {
              ref: messagesContainerRef,
              className: "min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-3 py-4 sm:px-4",
              children: [
                isLoading ? /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center justify-center gap-2 py-16 text-slate-500", children: [
                  /* @__PURE__ */ jsx(AiOutlineReload, { className: "animate-spin text-2xl text-teal-600" }),
                  /* @__PURE__ */ jsx("p", { className: "text-base", children: "A preparar o assistente…" })
                ] }) : visibleMessages.length > 0 ? visibleMessages.map((msg) => {
                  const isSupport = msg.user === "support";
                  const isEnd = msg.message === END_CHAT_MESSAGE;
                  return /* @__PURE__ */ jsx(
                    "div",
                    {
                      className: `flex ${isSupport ? "justify-start" : "justify-end"}`,
                      children: /* @__PURE__ */ jsxs(
                        "div",
                        {
                          className: `max-w-[88%] px-3.5 py-2.5 text-base leading-relaxed ${isEnd ? "bg-amber-50 text-amber-900" : isSupport ? "bg-white text-[var(--chat-ink)] shadow-sm ring-1 ring-slate-200/80" : "bg-[var(--chat-deep)] text-white"}`,
                          children: [
                            /* @__PURE__ */ jsx("div", { className: "whitespace-pre-wrap break-words", children: isEnd ? "Conversa encerrada" : linkifyMessage(msg.message) }),
                            !isEnd && /* @__PURE__ */ jsx(
                              "span",
                              {
                                className: `mt-1.5 block text-xs ${isSupport ? "text-slate-400" : "text-white/60"}`,
                                children: formatTime(msg.created_at)
                              }
                            )
                          ]
                        }
                      )
                    },
                    msg.id
                  );
                }) : /* @__PURE__ */ jsxs("div", { className: "px-2 py-10 text-center text-slate-500", children: [
                  /* @__PURE__ */ jsx(AiOutlineMessage, { className: "mx-auto mb-2 text-3xl text-slate-300" }),
                  /* @__PURE__ */ jsx("p", { className: "text-base", children: "Pergunte sobre o SIGESC" })
                ] }),
                isTyping && /* @__PURE__ */ jsx("div", { className: "flex justify-start", children: /* @__PURE__ */ jsx("div", { className: "bg-white px-4 py-3 text-sm text-slate-500 shadow-sm ring-1 ring-slate-200/80", children: "Assistente a escrever…" }) }),
                /* @__PURE__ */ jsx("div", { ref: messagesEndRef })
              ]
            }
          ),
          chatEnded ? /* @__PURE__ */ jsxs("div", { className: "shrink-0 border-t border-slate-200 bg-white px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]", children: [
            /* @__PURE__ */ jsx("p", { className: "mb-3 text-center text-base text-slate-600", children: "Esta conversa terminou." }),
            chatUserType.current !== "support" && /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: startNewChat,
                disabled: isLoading,
                className: "flex w-full items-center justify-center gap-2 bg-[var(--chat-deep)] px-4 py-3 text-base font-semibold text-white transition hover:bg-[#0a3340]",
                children: [
                  isLoading ? /* @__PURE__ */ jsx(AiOutlineReload, { className: "animate-spin" }) : /* @__PURE__ */ jsx(AiOutlineComment, {}),
                  "Nova conversa"
                ]
              }
            )
          ] }) : /* @__PURE__ */ jsxs(
            "form",
            {
              onSubmit: handleSendMessage,
              className: "shrink-0 border-t border-slate-200 bg-white px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-4",
              children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-end gap-2", children: [
                  /* @__PURE__ */ jsx(
                    "textarea",
                    {
                      ref: inputRef,
                      rows: 1,
                      value: message,
                      onChange: (e) => setMessage(e.target.value),
                      onKeyDown,
                      disabled: isSending,
                      placeholder: "Escreva a sua pergunta…",
                      className: "max-h-32 min-h-[3rem] flex-1 resize-none border border-slate-200 bg-[#f7fafb] px-3.5 py-3 text-base leading-normal text-[var(--chat-ink)] outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/25 disabled:opacity-60",
                      style: { fontSize: "16px" }
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "submit",
                      disabled: isSending || !message.trim(),
                      "aria-label": "Enviar",
                      className: "inline-flex h-12 w-12 shrink-0 items-center justify-center bg-[var(--chat-accent)] text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-slate-300",
                      children: isSending ? /* @__PURE__ */ jsx(AiOutlineReload, { className: "animate-spin text-xl" }) : /* @__PURE__ */ jsx(AiOutlineSend, { className: "text-xl" })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("p", { className: "mt-2 text-center text-xs text-slate-400", children: [
                  "Prefere humano?",
                  " ",
                  /* @__PURE__ */ jsxs(
                    "a",
                    {
                      href: whatsapp.url,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "font-medium text-emerald-700 underline",
                      children: [
                        "WhatsApp ",
                        whatsapp.display
                      ]
                    }
                  )
                ] })
              ]
            }
          )
        ]
      }
    ) }),
    /* @__PURE__ */ jsxs(
      motion.button,
      {
        type: "button",
        onClick: () => void toggleChat(),
        whileHover: { scale: 1.04 },
        whileTap: { scale: 0.96 },
        "aria-label": isOpen ? "Fechar assistente" : "Abrir assistente SIGESC",
        className: `pointer-events-auto relative mb-[max(0px,env(safe-area-inset-bottom))] ml-auto flex h-14 w-14 items-center justify-center rounded-full shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-300 ${isOpen ? "bg-slate-600" : "bg-[linear-gradient(135deg,#0c3d4a_0%,#0d9488_100%)]"}`,
        children: [
          hasUnreadMessages && !chatEnded && /* @__PURE__ */ jsx(
            motion.span,
            {
              initial: { scale: 0 },
              animate: { scale: 1 },
              className: "absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full bg-rose-500"
            }
          ),
          isLoading ? /* @__PURE__ */ jsx(AiOutlineReload, { className: "animate-spin text-2xl text-white" }) : isOpen ? /* @__PURE__ */ jsx(AiOutlineClose, { className: "text-2xl text-white" }) : /* @__PURE__ */ jsx(AiOutlineMessage, { className: "text-2xl text-white" })
        ]
      }
    )
  ] });
};
const ChatComponent$1 = ChatComponent;
const ATTRIBUTION_STORAGE_KEY = "sigesc_attribution_v1";
const CONSENT_STORAGE_KEY = "sigesc_cookie_consent_v1";
const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid"
];
const recentDedupeKeys = /* @__PURE__ */ new Map();
let metaPixelBooted = false;
function getCookieConsent() {
  if (typeof window === "undefined")
    return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw)
      return null;
    const parsed = JSON.parse(raw);
    if (typeof (parsed == null ? void 0 : parsed.analytics) === "boolean" && typeof (parsed == null ? void 0 : parsed.marketing) === "boolean") {
      return {
        essential: true,
        analytics: parsed.analytics,
        marketing: parsed.marketing,
        updated_at: String(parsed.updated_at || "")
      };
    }
  } catch {
  }
  return null;
}
function applyConsentToTrackers(consent) {
  if (typeof window === "undefined")
    return;
  const analyticsState = consent.analytics ? "granted" : "denied";
  const marketingState = consent.marketing ? "granted" : "denied";
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      analytics_storage: analyticsState,
      ad_storage: marketingState,
      ad_user_data: marketingState,
      ad_personalization: marketingState
    });
  }
  if (consent.marketing) {
    maybeBootMetaPixel();
  }
}
function saveCookieConsent(choices) {
  const state = {
    essential: true,
    analytics: choices.analytics,
    marketing: choices.marketing,
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(state));
    } catch {
    }
    applyConsentToTrackers(state);
    window.dispatchEvent(new CustomEvent("sigesc:consent-updated", { detail: state }));
  }
  return state;
}
function maybeBootMetaPixel() {
  var _a, _b, _c, _d;
  if (typeof window === "undefined" || metaPixelBooted)
    return;
  const pixelId = (_b = (_a = window.__SIGESC_TRACKING__) == null ? void 0 : _a.metaPixelId) == null ? void 0 : _b.trim();
  if (!pixelId)
    return;
  metaPixelBooted = true;
  if (!window.fbq) {
    const n = function(...args) {
      if (n.callMethod) {
        n.callMethod(...args);
      } else {
        n.queue.push(args);
      }
    };
    if (!window._fbq)
      window._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    window.fbq = n;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }
  (_c = window.fbq) == null ? void 0 : _c.call(window, "init", pixelId);
  (_d = window.fbq) == null ? void 0 : _d.call(window, "track", "PageView");
}
function getStoredAttribution() {
  if (typeof window === "undefined")
    return {};
  try {
    const raw = window.localStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
function decorateOutboundUrl(rawUrl, extraParams) {
  if (!rawUrl)
    return rawUrl;
  try {
    const isAbsolute = rawUrl.startsWith("http://") || rawUrl.startsWith("https://");
    const base = typeof window !== "undefined" ? window.location.origin : "https://sisgesc.net";
    const url = new URL(rawUrl, base);
    if (extraParams) {
      Object.entries(extraParams).forEach(([k, v]) => {
        if (v && !url.searchParams.has(k)) {
          url.searchParams.set(k, v);
        }
      });
    }
    const attr = getStoredAttribution();
    if (url.hostname.endsWith("sisgesc.net") || url.hostname === "localhost" || url.hostname === "127.0.0.1") {
      for (const key of UTM_KEYS) {
        const val = attr[key];
        if (val && !url.searchParams.has(key)) {
          url.searchParams.set(key, val);
        }
      }
    }
    return isAbsolute ? url.toString() : url.pathname + url.search + url.hash;
  } catch {
    return rawUrl;
  }
}
function buildContextualWhatsAppUrl(message) {
  const attr = getStoredAttribution();
  const campaignTag = attr.utm_campaign ? ` [Campanha: ${attr.utm_campaign}]` : attr.utm_source ? ` [Origem: ${attr.utm_source}]` : "";
  return `https://wa.me/${SIGESC_WHATSAPP_DIGITS}?text=${encodeURIComponent(
    `${message}${campaignTag}`
  )}`;
}
function trackEvent(eventName, params = {}, dedupeKey, dedupeWindowMs = 2500) {
  if (typeof window === "undefined")
    return;
  const now = Date.now();
  const key = dedupeKey || `${eventName}:${JSON.stringify(params)}`;
  const lastFired = recentDedupeKeys.get(key);
  if (lastFired && now - lastFired < dedupeWindowMs) {
    return;
  }
  recentDedupeKeys.set(key, now);
  const attr = getStoredAttribution();
  const enrichedParams = {
    page_path: window.location.pathname,
    ...attr.utm_source ? { utm_source: attr.utm_source } : {},
    ...attr.utm_medium ? { utm_medium: attr.utm_medium } : {},
    ...attr.utm_campaign ? { utm_campaign: attr.utm_campaign } : {},
    ...params
  };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...enrichedParams
  });
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, enrichedParams);
  }
  const consent = getCookieConsent();
  if ((consent == null ? void 0 : consent.marketing) && typeof window.fbq === "function") {
    if (eventName === "view_product") {
      window.fbq("track", "ViewContent", {
        content_name: params.product_name || params.product_slug,
        content_ids: [params.product_slug || "sigesc"],
        content_type: "product",
        currency: "AOA"
      });
    } else if (eventName === "generate_lead") {
      window.fbq("track", "Lead", {
        content_name: params.lead_type || "contact",
        content_category: params.product_slug || "sigesc",
        currency: "AOA"
      });
    } else if (eventName === "whatsapp_click") {
      window.fbq("track", "Contact", {
        content_name: params.product_slug || window.location.pathname
      });
    } else if (eventName === "begin_trial_click") {
      window.fbq("track", "InitiateCheckout", {
        content_name: params.plan_slug || params.product_slug || "trial",
        currency: "AOA"
      });
    }
  }
}
function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [analyticsChecked, setAnalyticsChecked] = useState(true);
  const [marketingChecked, setMarketingChecked] = useState(true);
  useEffect(() => {
    const existing = getCookieConsent();
    if (!existing) {
      setVisible(true);
    }
  }, []);
  if (!visible)
    return null;
  const handleAcceptAll = () => {
    saveCookieConsent({ analytics: true, marketing: true });
    setVisible(false);
  };
  const handleEssentialOnly = () => {
    saveCookieConsent({ analytics: false, marketing: false });
    setVisible(false);
  };
  const handleSaveCustom = () => {
    saveCookieConsent({
      analytics: analyticsChecked,
      marketing: marketingChecked
    });
    setVisible(false);
  };
  return /* @__PURE__ */ jsx(
    "aside",
    {
      role: "region",
      "aria-label": "Preferências de cookies e privacidade",
      className: "fixed inset-x-0 bottom-0 z-[80] border-t border-slate-700/80 bg-[#072030]/95 px-4 py-3.5 text-white shadow-2xl backdrop-blur sm:px-6",
      children: /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-7xl flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between", children: [
        /* @__PURE__ */ jsxs("div", { className: "max-w-3xl text-xs leading-relaxed text-slate-200 sm:text-[13px]", children: [
          /* @__PURE__ */ jsxs("p", { children: [
            /* @__PURE__ */ jsx("strong", { className: "font-semibold text-white", children: "Privacidade & Cookies:" }),
            " ",
            "Utilizamos cookies essenciais para o funcionamento seguro do portal e, mediante o seu consentimento, cookies analíticos e de atribuição comercial para melhorar a sua experiência no SIGESC. Consulte a nossa",
            " ",
            /* @__PURE__ */ jsx(
              Link,
              {
                href: "/resources/privacy",
                className: "font-semibold text-[#7dd3fc] underline hover:text-white",
                children: "Política de Privacidade"
              }
            ),
            "."
          ] }),
          customizing && /* @__PURE__ */ jsxs("div", { className: "mt-3 flex flex-wrap items-center gap-4 border-t border-white/15 pt-2.5 text-xs", children: [
            /* @__PURE__ */ jsxs("label", { className: "inline-flex items-center gap-2 text-slate-300", children: [
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "checkbox",
                  checked: true,
                  disabled: true,
                  className: "rounded border-slate-500 text-[#00a5cf]"
                }
              ),
              /* @__PURE__ */ jsx("span", { children: "Essenciais (obrigatórios)" })
            ] }),
            /* @__PURE__ */ jsxs("label", { className: "inline-flex cursor-pointer items-center gap-2 text-white", children: [
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "checkbox",
                  checked: analyticsChecked,
                  onChange: (e) => setAnalyticsChecked(e.target.checked),
                  className: "rounded border-slate-400 text-[#00a5cf] focus:ring-[#00a5cf]"
                }
              ),
              /* @__PURE__ */ jsx("span", { children: "Analíticos (Google Analytics 4)" })
            ] }),
            /* @__PURE__ */ jsxs("label", { className: "inline-flex cursor-pointer items-center gap-2 text-white", children: [
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "checkbox",
                  checked: marketingChecked,
                  onChange: (e) => setMarketingChecked(e.target.checked),
                  className: "rounded border-slate-400 text-[#00a5cf] focus:ring-[#00a5cf]"
                }
              ),
              /* @__PURE__ */ jsx("span", { children: "Atribuição & Campanha (UTM / Meta)" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex shrink-0 flex-wrap items-center gap-2", children: [
          !customizing ? /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => setCustomizing(true),
              className: "rounded-md border border-white/20 px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10",
              children: "Personalizar"
            }
          ) : /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: handleSaveCustom,
              className: "rounded-md border border-[#7dd3fc]/60 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20",
              children: "Guardar escolha"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: handleEssentialOnly,
              className: "rounded-md border border-white/25 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/10",
              children: "Apenas essenciais"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: handleAcceptAll,
              className: "rounded-md bg-[#00a5cf] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0090b5]",
              children: "Aceitar todos"
            }
          )
        ] })
      ] })
    }
  );
}
const features = [
  {
    icon: FiShield,
    className: "text-lg",
    name: "Faturação Eletrónica AGT",
    slug: "faturacao-eletronica-agt",
    category: "Fiscal & Faturação",
    isNew: true,
    badge: "Certificação FE/323/AGT/2026",
    desc: "Submissão eletrónica direta à AGT, séries fiscais anuais, assinatura JWS RSA, QR Code oficial, consulta NIF e exportação SAF-T (AO).",
    image: "/img/comercial/agt-fe.png",
    highlights: [
      "Certificação oficial AGT n.º FE/323/AGT/2026",
      "Séries eletrónicas, assinatura JWS RSA e QR Code",
      "Envio em tempo real, contingência e SAF-T (AO)"
    ],
    color: "sky",
    href: "/modules/faturacao-eletronica-agt"
  },
  {
    icon: FiCpu,
    className: "text-lg",
    name: "Inteligência Artificial (Copilot & Meta AI)",
    slug: "inteligencia-artificial",
    category: "IA & Omnicanal",
    isNew: true,
    badge: "Novo · Copilot ERP + Agente 24/7",
    desc: "Assistente Copilot interno com leitura real de vendas e stock, aliado ao Agente Autónomo Meta AI para WhatsApp, Instagram e Messenger.",
    image: "/img/comercial/ia-copilot.png",
    highlights: [
      "Análises financeiras e de stock em linguagem natural",
      "Atendimento automático 24/7 no WhatsApp e Instagram",
      "Consulta catálogo real em Kwanzas e transfere para humanos"
    ],
    color: "teal",
    href: "/modules/inteligencia-artificial"
  },
  {
    icon: FiMessageCircle,
    className: "text-lg",
    name: "WhatsApp Live Inbox & Omnicanal",
    slug: "whatsapp-e-omnicanal",
    category: "IA & Omnicanal",
    isNew: true,
    badge: "Novo · Multiagente em Tempo Real",
    desc: "Caixa de entrada multiagente para atender WhatsApp oficial, Instagram e Messenger em equipa, ligada ao CRM e à faturação.",
    image: "/img/comercial/whatsapp-inbox.png",
    highlights: [
      "Vários operadores no mesmo número oficial WhatsApp",
      "Unifica WhatsApp Cloud API, Instagram e Messenger",
      "Envio direto de produtos, proformas e faturas no chat"
    ],
    color: "emerald",
    href: "/modules/whatsapp-e-omnicanal"
  },
  {
    icon: FiCoffee,
    className: "text-lg",
    name: "POS Restauração, Mesas & Cozinha",
    slug: "restaurantes",
    category: "Vendas & POS",
    isNew: true,
    badge: "Novo · Salas, Mesas & Comandas",
    desc: "Mapa visual de salas e esplanadas, envio imediato de pedidos para cozinha e bar, reservas, takeaway e divisão de conta.",
    image: "/img/comercial/restaurante-pedidos.png",
    highlights: [
      "Mapa de salas e mesas com estado em tempo real",
      "Comandas diretas para cozinha/bar, takeaway e delivery",
      "Divisão de conta e pagamento misto TPA Multicaixa"
    ],
    color: "amber",
    href: "/modules/restaurantes"
  },
  {
    icon: FiRefreshCw,
    className: "text-lg",
    name: "Faturas Parceladas & Subscrições",
    slug: "faturas-parceladas-e-subscricoes",
    category: "Fiscal & Faturação",
    isNew: true,
    badge: "Novo · Prestações & Avenças",
    desc: "Planos de pagamento faseado a prestações, faturação recorrente automática para contratos mensais e controlo de vencimentos.",
    image: "/img/comercial/parcelas.png",
    highlights: [
      "Cronograma de prestações com recibos parciais AGT",
      "Geração automática de avenças mensais ou anuais",
      "Alertas de vencimento e limites de crédito por cliente"
    ],
    color: "blue",
    href: "/modules/faturas-parceladas-e-subscricoes"
  },
  {
    icon: FiShoppingCart,
    className: "text-lg",
    name: "Ponto de Venda (PDV)",
    slug: "ponto-de-venda",
    category: "Vendas & POS",
    badge: "Online & Offline · Balcão Rápido",
    desc: "Terminal POS rápido com leitura de código de barras, múltiplos pagamentos Multicaixa, fecho cego de turno e operação offline.",
    image: "/img/comercial/pdv-terminal.png",
    highlights: [
      "Continua a vender mesmo sem internet (sync automático)",
      "Leitor EAN/QR, talão térmico 80mm e A4 certificado AGT",
      "Abertura, sangria e fecho auditado por operador de caixa"
    ],
    color: "blue",
    href: "/modules/ponto-de-venda"
  },
  {
    icon: FiFileText,
    className: "text-lg",
    name: "Faturação Comercial",
    slug: "faturamento",
    category: "Fiscal & Faturação",
    badge: "FT · FR · PP · OR · RC · NC · GR",
    desc: "Emissão completa de faturas, faturas-recibo, proformas, orçamentos, notas de crédito e recibos com IVA 14% e conta corrente.",
    image: "/img/comercial/faturacao.png",
    highlights: [
      "Conversão de Proforma ou Orçamento em Fatura num clique",
      "IVA (14%, 7%, 5%, 1%, Isento) e retenção na fonte 6,5%",
      "Extrato de conta corrente e envio PDF por Email/WhatsApp"
    ],
    color: "teal",
    href: "/modules/faturamento"
  },
  {
    icon: FiPackage,
    className: "text-lg",
    name: "Gestão de Stock e Inventário",
    slug: "gestao-de-stock",
    category: "Stock & Operações",
    badge: "Multiarmazém, Lotes & Validades",
    desc: "Controlo rigoroso de existências em múltiplas lojas e armazéns, rastreio de lotes/validades, transferências e contagens físicas.",
    image: "/img/comercial/stock-produtos.png",
    highlights: [
      "Saldos em tempo real por loja, filial e depósito",
      "Controlo de lotes, datas de validade e alertas de rutura",
      "Valorização de inventário, margens e etiquetas de barras"
    ],
    color: "emerald",
    href: "/modules/gestao-de-stock"
  },
  {
    icon: FiDollarSign,
    className: "text-lg",
    name: "Gestão Financeira e Tesouraria",
    slug: "gestao-financeira",
    category: "Finanças & Capital Humano",
    badge: "Fluxo de Caixa, Bancos & Custos",
    desc: "Visão consolidada de caixas e contas bancárias angolanas, despesas, contas a pagar e receber e análise de rentabilidade.",
    image: "/img/comercial/financas.png",
    highlights: [
      "Fluxo de caixa diário e saldos multi-banco (IBAN AO)",
      "Controlo de despesas fixas/variáveis e centros de custo",
      "Mapa de contas a pagar, a receber e lucro operacional"
    ],
    color: "emerald",
    href: "/modules/gestao-financeira"
  },
  {
    icon: FiUsers,
    className: "text-lg",
    name: "Recursos Humanos, IRT & INSS",
    slug: "gestao-de-funcionarios",
    category: "Finanças & Capital Humano",
    badge: "Folha Salarial Angola · OGE 2026",
    desc: "Gestão de colaboradores, contratos, assiduidade e processamento salarial automático com tabelas oficiais de IRT e INSS (3%/8%).",
    image: "/img/comercial/rh-impostos.png",
    highlights: [
      "Cálculo automático de IRT Grupo A (isenção até 150.000 Kz)",
      "Apuramento Segurança Social INSS (3% trabalhador / 8% empresa)",
      "Subsídios, faltas, férias, 13.º mês e recibos em PDF"
    ],
    color: "sky",
    href: "/modules/gestao-de-funcionarios"
  },
  {
    icon: FiShoppingBag,
    className: "text-lg",
    name: "Loja Virtual ({loja}.sisgesc.net)",
    slug: "loja-virtual",
    category: "E-Commerce & Expansão",
    badge: "Subdomínio Próprio Gratuito",
    desc: "Lance a loja online oficial da sua empresa com subdomínio gratuito ({marca}.sisgesc.net) e stock 100% sincronizado com o ERP.",
    image: "/img/comercial/loja-virtual.png",
    highlights: [
      "Endereço próprio {suaempresa}.sisgesc.net com SSL incluído",
      "Catálogo, fotos, preços em Kz e stock em tempo real",
      "Encomendas online caem diretamente no painel SIGESC"
    ],
    color: "sky",
    href: "/modules/loja-virtual"
  },
  {
    icon: FiMessageSquare,
    className: "text-lg",
    name: "CRM & Pipeline Comercial",
    slug: "crm",
    category: "IA & Omnicanal",
    badge: "Funil Kanban & Oportunidades",
    desc: "Organize leads, propostas e follow-ups num funil Kanban visual e converta negócios ganhos diretamente em faturas AGT.",
    image: "/img/comercial/crm-pipeline.png",
    highlights: [
      "Pipeline Kanban com previsão de receita por etapa",
      "Ficha 360° do cliente com conversas, tarefas e faturas",
      "Conversão direta de oportunidade em Proforma ou Fatura"
    ],
    color: "teal",
    href: "/modules/crm"
  },
  {
    icon: FiVideo,
    className: "text-lg",
    name: "Chamadas e Videoconferências",
    slug: "chamadas-e-conferencias",
    category: "IA & Omnicanal",
    badge: "Reuniões HD no Navegador",
    desc: "Salas de videoconferência HD com partilha e gravação de ecrã, chamadas internas entre colegas e links externos para clientes sem conta.",
    image: "/img/comercial/conferencia-sala.png",
    highlights: [
      "Clientes entram por link no browser sem instalar nada",
      "Partilha de ecrã e gravação de sessões comerciais",
      "Chamadas diretas entre utilizadores e filiais da empresa"
    ],
    color: "sky",
    href: "/modules/chamadas-e-conferencias"
  },
  {
    icon: FiCreditCard,
    className: "text-lg",
    name: "Compras e Fornecedores",
    slug: "gestao-de-compras",
    category: "Stock & Operações",
    badge: "Aprovisionamento & Custos",
    desc: "Encomendas a fornecedores, conferência de receção de mercadorias, atualização automática de preço de custo e contas a pagar.",
    image: "/img/comercial/compras.png",
    highlights: [
      "Pedidos de compra gerados a partir de alertas de stock",
      "Entrada imediata de quantidades, lotes e custos reais",
      "Histórico de fornecedores e controlo de faturas a pagar"
    ],
    color: "blue",
    href: "/modules/gestao-de-compras"
  },
  {
    icon: FiMapPin,
    className: "text-lg",
    name: "Marketplace SIGESC",
    slug: "marketplace",
    category: "E-Commerce & Expansão",
    badge: "marketplace.sisgesc.net",
    desc: "Publique produtos e serviços por província e cidade no diretório público Marketplace SIGESC para captar novos clientes.",
    image: "/img/comercial/marketplace.png",
    highlights: [
      "Vitrine pública nacional em marketplace.sisgesc.net",
      "Pesquisa local por cidade, categoria, produtos e serviços",
      "Preços e encomendas sincronizados com o SIGESC Comercial"
    ],
    color: "amber",
    href: "/modules/marketplace"
  },
  {
    icon: FiGlobe,
    className: "text-lg",
    name: "Dropshipping & Carteira",
    slug: "dropshipping",
    category: "E-Commerce & Expansão",
    badge: "Venda Online sem Stock Físico",
    desc: "Importe catálogos de fornecedores internacionais, aplique regras de margem cambial e liquide ordens pela carteira integrada.",
    image: "/img/comercial/dropshipping-wallet.png",
    highlights: [
      "Integração com fornecedores globais sem stock prévio",
      "Carteira integrada para pagamento rápido de fulfillment",
      "Sincronização direta com a Loja Virtual da empresa"
    ],
    color: "teal",
    href: "/modules/dropshipping"
  },
  {
    icon: FiCalendar,
    className: "text-lg",
    name: "Agendamentos & Fila Digital",
    slug: "agendamentos",
    category: "Vendas & POS",
    badge: "Marcações por Profissional",
    desc: "Calendário de marcações por técnico ou gabinete, gestão de fila de chegada e faturação imediata para empresas de serviços.",
    image: "/img/comercial/agendamentos.png",
    highlights: [
      "Agenda diária e semanal por colaborador ou sala",
      "Ideal para salões, oficinas, estética e consultoria",
      "Conversão do serviço concluído em fatura e comissão"
    ],
    color: "sky",
    href: "/modules/agendamentos"
  },
  {
    icon: FiBarChart2,
    className: "text-lg",
    name: "Marketing & Campanhas",
    slug: "marketing",
    category: "IA & Omnicanal",
    badge: "Fidelização & Promoções",
    desc: "Segmentação da base de clientes por histórico de compras, tabelas promocionais, cupões e campanhas com medição de retorno.",
    image: "/img/comercial/crm-painel.png",
    highlights: [
      "Segmentação de clientes VIP, recorrentes ou inativos",
      "Promoções e cupões sincronizados entre PDV e Loja Virtual",
      "Relatórios de vendas geradas por ação comercial"
    ],
    color: "amber",
    href: "/modules/marketing"
  },
  {
    icon: FiTruck,
    className: "text-lg",
    name: "Logística, Guias & Entregas",
    slug: "logisticas",
    category: "Stock & Operações",
    badge: "Guias de Transporte AGT",
    desc: "Emissão de Guias de Remessa e Transporte legais, controlo de transferências inter-armazéns e rastreio de expedições.",
    image: "/img/comercial/stock-resumo.png",
    highlights: [
      "Guias de Transporte e Remessa com matrícula e moradas",
      "Rastreio de mercadoria em trânsito entre filiais",
      "Organização de entregas locais e custos de expedição"
    ],
    color: "emerald",
    href: "/modules/logisticas"
  }
];
const ecosystemProducts = [
  {
    slug: "comercial",
    name: "SIGESC Comercial",
    shortName: "Comercial ERP",
    tagline: "Faturação AGT, PDV, Stock, IA Copilot & WhatsApp",
    sector: "ERP Principal",
    href: "/produtos/comercial",
    image: "/img/comercial/dashboard.png",
    icon: FiShoppingCart,
    badge: "AGT FE/323/AGT/2026"
  },
  {
    slug: "hospitalar",
    name: "SIGESC Hospitalar & Clínica",
    shortName: "Hospitalar & Clínica",
    tagline: "Recepção, triagem, consulta, internamento, lab e farmácia",
    sector: "Saúde & HIS",
    href: "/produtos/hospitalar",
    image: "/img/produtos/hospitalar/dashboard.png",
    icon: FiActivity,
    badge: "clinic.sisgesc.net"
  },
  {
    slug: "odonto",
    name: "SIGESC Odonto",
    shortName: "Medicina Dentária",
    tagline: "Odontograma FDI, planos multifase, prótese e repasse",
    sector: "Clínicas Dentárias",
    href: "/produtos/odonto",
    image: "/img/produtos/odonto/odontograma.png",
    icon: FiSmile,
    badge: "Odontograma FDI"
  },
  {
    slug: "escolar",
    name: "SIGESC Escolar",
    shortName: "Escolar & Formação",
    tagline: "Formandos, matrículas, aulas, frota, exames e propinas",
    sector: "Ensino & Escolas Condução",
    href: "/produtos/escolar",
    image: "/img/produtos/escolar/dashboard.png",
    icon: FiBookOpen,
    badge: "Gestão Académica"
  },
  {
    slug: "hotelaria",
    name: "SIGESC Hotelaria",
    shortName: "Hotelaria PMS",
    tagline: "Front Desk, quadro de quartos, reservas, fólios e governança",
    sector: "Hotéis & Alojamento",
    href: "/produtos/hotelaria",
    image: "/img/produtos/hotelaria/quadro-quartos.png",
    icon: FiHome,
    badge: "PMS Hoteleiro"
  },
  {
    slug: "pagamento-inteligente",
    name: "SIGESC Pagamento Inteligente",
    shortName: "Pagamento Inteligente",
    tagline: "Validação OCR e antifraude de comprovativos BAI, BFA e Multicaixa",
    sector: "OCR & Antifraude",
    href: "/produtos/pagamento-inteligente",
    image: "/img/produtos/pagamento-inteligente/analise-ocr.png",
    icon: FiShield,
    badge: "Motor Antifraude AO"
  },
  {
    slug: "developers",
    name: "SIGESC para Developers",
    shortName: "Developers & API AGT",
    tagline: "API REST de faturação eletrónica AGT, Sandbox e Webhooks",
    sector: "API Fiscal & SDKs",
    href: "/produtos/developers",
    image: "/img/produtos/developers/dashboard.png",
    icon: FiCode,
    badge: "API REST Fiscal"
  },
  {
    slug: "hub",
    name: "SIGESC HUB",
    shortName: "HUB & Contabilidade",
    tagline: "Consolidação multiempresa e Contabilidade Geral PGC Angola",
    sector: "Holdings & Contabilistas",
    href: "/produtos/hub",
    image: "/img/produtos/hub/dashboard.png",
    icon: FiLayers,
    badge: "hub.sisgesc.net"
  }
];
const performanceMetrics = [
  { number: "FE/323/AGT/2026", label: "Certificação Oficial AGT" },
  { number: "19 Módulos", label: "Nativos no ERP Comercial" },
  { number: "8 Produtos", label: "Ecossistema Integrado" },
  { number: "99.9%", label: "Disponibilidade Cloud + Offline" }
];
function FooterComponent() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const handleNewsletterSubmit = async (e) => {
    var _a, _b;
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!email)
      return;
    setSubmitting(true);
    setFeedback(null);
    try {
      await axios.post("/newsletter/new-email", { email });
      trackEvent("newsletter_subscribe", { method: "footer_form" });
      setNewsletterEmail("");
      setFeedback({
        type: "ok",
        text: "Subscrição confirmada! Obrigado por acompanhar o SIGESC."
      });
    } catch (err) {
      const msg = ((_b = (_a = err == null ? void 0 : err.response) == null ? void 0 : _a.data) == null ? void 0 : _b.message) || "Verifique o endereço de email ou tente novamente.";
      setFeedback({ type: "err", text: msg });
    } finally {
      setSubmitting(false);
    }
  };
  return /* @__PURE__ */ jsxs("footer", { className: "border-t border-slate-200 bg-white pt-14 pb-10 text-slate-700", children: [
    /* @__PURE__ */ jsx(ChatComponent$1, {}),
    /* @__PURE__ */ jsx(CookieConsentBanner, {}),
    /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-4 lg:pr-6", children: [
          /* @__PURE__ */ jsxs(Link, { href: "/", className: "inline-flex items-center gap-2", children: [
            /* @__PURE__ */ jsx("span", { className: "inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#00a5cf] text-lg font-bold text-white", children: "S" }),
            /* @__PURE__ */ jsx("span", { className: "text-xl font-bold tracking-tight text-slate-900", children: "IGESC" })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-4 text-sm leading-relaxed text-slate-600", children: "Ecossistema completo de software empresarial, faturação eletrónica certificada pela AGT, saúde, educação, hotelaria, validação antifraude e contabilidade para Angola." }),
          /* @__PURE__ */ jsxs("div", { className: "mt-5 rounded-lg border border-amber-200 bg-amber-50/80 px-3.5 py-2.5", children: [
            /* @__PURE__ */ jsx("p", { className: "text-[10px] font-bold uppercase tracking-[0.14em] text-amber-900", children: SIGESC_AGT_CERT_LABEL }),
            /* @__PURE__ */ jsx("p", { className: "mt-0.5 font-mono text-sm font-bold tracking-wider text-[#072030]", children: SIGESC_AGT_CERT_NUMBER })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-5 space-y-2 text-sm text-slate-600", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ jsx(BsPhone, { className: "text-[#00a5cf]" }),
              /* @__PURE__ */ jsx("span", { children: SIGESC_WHATSAPP_DISPLAY })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ jsx(AiOutlineMail, { className: "text-[#00a5cf]" }),
              /* @__PURE__ */ jsx("span", { children: "comercial.sigesc@gmail.com" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-5 flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(
              "a",
              {
                href: "https://www.facebook.com/Sisgesc",
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": "Facebook SIGESC",
                className: "rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-[#00a5cf]",
                children: /* @__PURE__ */ jsx(BsFacebook, { className: "text-lg" })
              }
            ),
            /* @__PURE__ */ jsx(
              "a",
              {
                href: "https://www.tiktok.com/@sigesc",
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": "TikTok SIGESC",
                className: "rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-[#00a5cf]",
                children: /* @__PURE__ */ jsx(BiLogoTiktok, { className: "text-lg" })
              }
            ),
            /* @__PURE__ */ jsx(
              "a",
              {
                href: "https://www.instagram.com/sigesc_ao/",
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": "Instagram SIGESC",
                className: "rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-[#00a5cf]",
                children: /* @__PURE__ */ jsx(AiFillInstagram, { className: "text-lg" })
              }
            ),
            /* @__PURE__ */ jsx(
              "a",
              {
                href: "https://www.youtube.com/@sigescTech",
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": "YouTube SIGESC",
                className: "rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-[#00a5cf]",
                children: /* @__PURE__ */ jsx(AiFillYoutube, { className: "text-lg" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-3", children: [
          /* @__PURE__ */ jsx("h4", { className: "text-sm font-bold uppercase tracking-[0.12em] text-slate-900", children: "Ecossistema SIGESC" }),
          /* @__PURE__ */ jsxs("ul", { className: "mt-4 space-y-2.5 text-sm", children: [
            ecosystemProducts.map((prod) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link,
              {
                href: prod.href,
                className: "text-slate-600 transition hover:text-[#00a5cf]",
                children: prod.name
              }
            ) }, prod.slug)),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link,
              {
                href: "/produtos",
                className: "font-semibold text-[#072030] hover:text-[#00a5cf]",
                children: "Ver catálogo completo →"
              }
            ) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-3", children: [
          /* @__PURE__ */ jsx("h4", { className: "text-sm font-bold uppercase tracking-[0.12em] text-slate-900", children: "Módulos em Destaque" }),
          /* @__PURE__ */ jsxs("ul", { className: "mt-4 space-y-2.5 text-sm", children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link,
              {
                href: "/modules/faturacao-eletronica-agt",
                className: "text-slate-600 transition hover:text-[#00a5cf]",
                children: "Faturação Eletrónica AGT"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link,
              {
                href: "/modules/inteligencia-artificial",
                className: "text-slate-600 transition hover:text-[#00a5cf]",
                children: "IA Copilot & Agente Meta AI"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link,
              {
                href: "/modules/whatsapp-e-omnicanal",
                className: "text-slate-600 transition hover:text-[#00a5cf]",
                children: "WhatsApp Live Inbox"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link,
              {
                href: "/modules/restaurantes",
                className: "text-slate-600 transition hover:text-[#00a5cf]",
                children: "POS Restauração & Cozinha"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link,
              {
                href: "/modules/faturas-parceladas-e-subscricoes",
                className: "text-slate-600 transition hover:text-[#00a5cf]",
                children: "Faturas Parceladas & Avenças"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link,
              {
                href: "/modules/ponto-de-venda",
                className: "text-slate-600 transition hover:text-[#00a5cf]",
                children: "Ponto de Venda (PDV)"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link,
              {
                href: "/modules/gestao-de-funcionarios",
                className: "text-slate-600 transition hover:text-[#00a5cf]",
                children: "RH, Salários, IRT & INSS"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link,
              {
                href: "/modules/loja-virtual",
                className: "text-slate-600 transition hover:text-[#00a5cf]",
                children: "Loja Virtual & Marketplace"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link,
              {
                href: "/solutions",
                className: "font-semibold text-[#072030] hover:text-[#00a5cf]",
                children: "Todos os 19 módulos →"
              }
            ) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2", children: [
          /* @__PURE__ */ jsx("h4", { className: "text-sm font-bold uppercase tracking-[0.12em] text-slate-900", children: "Empresa & Fiscal" }),
          /* @__PURE__ */ jsxs("ul", { className: "mt-4 space-y-2.5 text-sm", children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { href: "/prices", className: "text-slate-600 hover:text-[#00a5cf]", children: "Planos e Preços" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link,
              {
                href: "/parceria",
                className: "text-slate-600 hover:text-[#00a5cf]",
                children: "Parceria · 40.000 Kz"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link,
              {
                href: "/calculadoras",
                className: "text-slate-600 hover:text-[#00a5cf]",
                children: "Calculadoras IVA & IRT"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link,
              {
                href: "/gerador-de-fatura",
                className: "text-slate-600 hover:text-[#00a5cf]",
                children: "Gerador de Fatura Grátis"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link,
              {
                href: "/blog/posts",
                className: "text-slate-600 hover:text-[#00a5cf]",
                children: "Blog Fiscal & Gestão"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link,
              {
                href: "/carreiras",
                className: "text-slate-600 hover:text-[#00a5cf]",
                children: "Carreiras"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { href: "/sobre", className: "text-slate-600 hover:text-[#00a5cf]", children: "Sobre o SIGESC" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link,
              {
                href: "/downloads",
                className: "text-slate-600 hover:text-[#00a5cf]",
                children: "Downloads"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { href: "/contact", className: "text-slate-600 hover:text-[#00a5cf]", children: "Contacto" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
              "a",
              {
                href: SIGESC_ADMIN_LOGIN_URL,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "text-slate-600 hover:text-[#00a5cf]",
                children: [
                  "Entrar (",
                  SIGESC_ADMIN_URL.replace("https://", ""),
                  ")"
                ]
              }
            ) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mb-10 rounded-xl border border-slate-200 bg-slate-50 p-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col justify-between gap-5 md:flex-row md:items-center", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h4", { className: "font-serif text-lg font-semibold text-slate-900", children: "Atualizações fiscais AGT e novidades do ecossistema SIGESC" }),
            /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-slate-600", children: "Receba alertas sobre legislação fiscal angolana, novos módulos e guias práticos para PME." })
          ] }),
          /* @__PURE__ */ jsxs(
            "form",
            {
              onSubmit: handleNewsletterSubmit,
              className: "flex w-full max-w-md flex-col gap-2.5 sm:flex-row",
              children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    id: "footer-newsletter-email",
                    type: "email",
                    required: true,
                    value: newsletterEmail,
                    onChange: (e) => setNewsletterEmail(e.target.value),
                    placeholder: "O seu email profissional",
                    className: "flex-1 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-[#00a5cf] focus:outline-none"
                  }
                ),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "submit",
                    disabled: submitting,
                    className: "rounded-md bg-[#072030] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0c3148] disabled:opacity-60",
                    children: submitting ? "A enviar…" : "Subscrever"
                  }
                )
              ]
            }
          )
        ] }),
        feedback && /* @__PURE__ */ jsx(
          "p",
          {
            className: `mt-3 text-xs font-medium ${feedback.type === "ok" ? "text-emerald-700" : "text-red-600"}`,
            children: feedback.text
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row", children: [
        /* @__PURE__ */ jsxs("p", { children: [
          "© ",
          (/* @__PURE__ */ new Date()).getFullYear(),
          " SIGESC — Software de Gestão Comercial. Todos os direitos reservados · Luanda, Angola."
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-5", children: [
          /* @__PURE__ */ jsx(Link, { href: "/resources/privacy", className: "hover:text-[#00a5cf]", children: "Privacidade" }),
          /* @__PURE__ */ jsx(Link, { href: "/resources/terms", className: "hover:text-[#00a5cf]", children: "Termos de Uso" }),
          /* @__PURE__ */ jsx(Link, { href: "/resources/faq", className: "hover:text-[#00a5cf]", children: "FAQ" }),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: SIGESC_GETTING_STARTED_URL,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "font-semibold text-[#072030] hover:text-[#00a5cf]",
              children: "Criar conta empresa"
            }
          )
        ] })
      ] })
    ] })
  ] });
}
const ICON = "h-3.5 w-3.5 shrink-0";
const NAV_LINK = "inline-flex h-9 items-center gap-1.5 rounded-md px-2.5 text-[13px] font-medium leading-none text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#00a5cf]";
const MOBILE_LINK = "flex min-h-11 items-center gap-3 rounded-lg px-3 text-[15px] font-medium leading-none text-slate-700 transition-colors hover:bg-sky-50 hover:text-[#00a5cf]";
const HeaderComponent = ({ auth }) => {
  var _a;
  const { user, setUser } = useLoggedUser();
  const { canAccessAiContent } = usePage().props;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState(null);
  useEffect(() => {
    setUser({ ...auth == null ? void 0 : auth.user });
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [auth, setUser]);
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);
  const solutionItems = features.map((item) => ({
    name: item.name,
    href: item.href,
    desc: item.category,
    isNew: item.isNew
  }));
  const productItems = ecosystemProducts.map((p) => ({
    name: p.name,
    href: p.href,
    desc: p.tagline,
    badge: p.sector
  }));
  const toolItems = [
    { name: "Calculadoras fiscais 2026", href: "/calculadoras", desc: "IVA 14%, IRT e impostos Angola" },
    { name: "Criar fatura online grátis", href: "/gerador-de-fatura", desc: "Gerador rápido sem registo" },
    { name: "QR & Código de barras", href: "/gerador-de-codigo-barras", desc: "EAN-13, CODE128 e logótipo" },
    { name: "Modelos de fatura A4", href: "/modelos-de-fatura", desc: "+20 templates para descarregar" },
    { name: "Pergunte ao Especialista", href: "/pergunte-ao-especialista", desc: "Dúvidas fiscais AGT e gestão" }
  ];
  const companyItems = [
    { name: "Sobre o SIGESC", href: "/sobre", desc: "Missão, presença em Angola e certificação AGT" },
    { name: "Clientes & Depoimentos", href: "/clients/depoiments", desc: "Empresas angolanas que operam com SIGESC" },
    { name: "Carreiras", href: "/carreiras", desc: "Vagas abertas e cultura de engenharia" },
    { name: "Loja de Equipamentos", href: "/shop", desc: "Hardware POS, impressoras térmicas e leitores" },
    { name: "Downloads (Desktop & Mobile)", href: "/downloads", desc: "Windows, macOS, Android e modo offline" },
    { name: "Contacto & Demonstração", href: "/contact", desc: "Fale com a nossa equipa em Luanda" }
  ];
  const primaryItems = [
    {
      href: "/produtos",
      icon: /* @__PURE__ */ jsx(BsBoxes, { className: ICON }),
      text: "Produtos",
      wideDropdown: true,
      dropdown: productItems,
      dropdownFooter: {
        label: "Ver catálogo completo dos 8 produtos →",
        href: "/produtos"
      }
    },
    {
      href: "/solutions",
      icon: /* @__PURE__ */ jsx(FaTools, { className: ICON }),
      text: "Soluções",
      wideDropdown: true,
      dropdown: solutionItems,
      dropdownFooter: {
        label: "Explorar todos os 19 módulos do SIGESC Comercial →",
        href: "/solutions"
      }
    },
    { href: "/prices", icon: /* @__PURE__ */ jsx(BsTag, { className: ICON }), text: "Preços" },
    { href: "/parceria", icon: /* @__PURE__ */ jsx(BsBuilding, { className: ICON }), text: "Parceria" },
    {
      href: "/calculadoras",
      icon: /* @__PURE__ */ jsx(BsCalculator, { className: ICON }),
      text: "Ferramentas",
      dropdown: toolItems
    },
    { href: "/blog/posts", icon: /* @__PURE__ */ jsx(FaRegNewspaper, { className: ICON }), text: "Blog" },
    {
      href: "/sobre",
      icon: /* @__PURE__ */ jsx(BsPerson, { className: ICON }),
      text: "Empresa",
      alignRight: true,
      dropdown: companyItems
    }
  ];
  if (canAccessAiContent) {
    primaryItems.push({
      href: "/admin/ai-content",
      icon: /* @__PURE__ */ jsx(FaRobot, { className: ICON }),
      text: "AI Content"
    });
    primaryItems.push({
      href: "/admin/carreiras",
      icon: /* @__PURE__ */ jsx(BsBriefcase, { className: ICON }),
      text: "Gerir vagas"
    });
  }
  const mobileItems = [
    ...primaryItems.filter((item) => item.text !== "Ferramentas" && item.text !== "Empresa"),
    { href: "/sobre", icon: /* @__PURE__ */ jsx(BsQuestionCircle, { className: ICON }), text: "Sobre" },
    { href: "/clients/depoiments", icon: /* @__PURE__ */ jsx(BsPerson, { className: ICON }), text: "Clientes" },
    { href: "/carreiras", icon: /* @__PURE__ */ jsx(BsBriefcase, { className: ICON }), text: "Carreiras" },
    { href: "/shop", icon: /* @__PURE__ */ jsx(BsShop, { className: ICON }), text: "Loja" },
    {
      href: "/calculadoras",
      icon: /* @__PURE__ */ jsx(BsCalculator, { className: ICON }),
      text: "Calculadoras Fiscais"
    },
    {
      href: "/gerador-de-fatura",
      icon: /* @__PURE__ */ jsx(BsFileEarmarkText, { className: ICON }),
      text: "Criar Fatura Grátis"
    },
    {
      href: "/gerador-de-codigo-barras",
      icon: /* @__PURE__ */ jsx(BsFileEarmarkText, { className: ICON }),
      text: "QR / Código Barras"
    },
    {
      href: "/modelos-de-fatura",
      icon: /* @__PURE__ */ jsx(BsFileEarmarkText, { className: ICON }),
      text: "Modelos de Fatura"
    },
    {
      href: "/pergunte-ao-especialista",
      icon: /* @__PURE__ */ jsx(BsChatDots, { className: ICON }),
      text: "Especialista Fiscal"
    }
  ];
  const supportItems = [
    { href: "/contact", icon: /* @__PURE__ */ jsx(RiCustomerService2Line, { className: ICON }), text: "Contacto" },
    { href: "/downloads", icon: /* @__PURE__ */ jsx(FaDownload, { className: ICON }), text: "Downloads" },
    { href: "/resources/help", icon: /* @__PURE__ */ jsx(BsQuestionCircle, { className: ICON }), text: "Ajuda" }
  ];
  const closeMenu = () => setIsMenuOpen(false);
  const NavLink = ({
    item,
    className,
    onClick
  }) => {
    const isExternal = item.href.startsWith("http");
    const content = /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("span", { className: "inline-flex shrink-0 text-current", children: item.icon }),
      /* @__PURE__ */ jsx("span", { className: "truncate", children: item.text })
    ] });
    if (isExternal) {
      return /* @__PURE__ */ jsx("a", { href: item.href, className, onClick, children: content });
    }
    return /* @__PURE__ */ jsx(Link, { href: item.href, className, onClick, children: content });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(
      "header",
      {
        className: `fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${isScrolled ? "border-slate-200/80 bg-white/95 shadow-sm backdrop-blur" : "border-slate-100 bg-white"}`,
        children: [
          /* @__PURE__ */ jsx("div", { className: "h-9 bg-[#072030] text-white", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8", children: [
            /* @__PURE__ */ jsxs("span", { className: "inline-flex min-w-0 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em]", children: [
              /* @__PURE__ */ jsx("span", { className: "truncate rounded bg-white/15 px-2 py-0.5", children: SIGESC_AGT_CERT_LABEL }),
              /* @__PURE__ */ jsx("span", { className: "hidden truncate text-[11px] font-medium normal-case tracking-normal text-sky-100 sm:inline", children: "Faturação Eletrónica · Ecossistema Empresarial Angola" })
            ] }),
            /* @__PURE__ */ jsx(
              Link,
              {
                href: "/modules/faturacao-eletronica-agt",
                className: "shrink-0 font-mono text-[12px] font-bold tracking-wider text-amber-200 hover:underline sm:text-[13px]",
                children: SIGESC_AGT_CERT_NUMBER
              }
            )
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxs("div", { className: "flex h-14 items-center justify-between gap-3 sm:h-16", children: [
            /* @__PURE__ */ jsxs(
              Link,
              {
                href: "/",
                className: "group flex min-w-0 shrink-0 items-center gap-2",
                onClick: closeMenu,
                children: [
                  /* @__PURE__ */ jsx("span", { className: "inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#00a5cf] text-[15px] font-bold text-white transition-colors group-hover:bg-[#0090b5]", children: "S" }),
                  /* @__PURE__ */ jsx("span", { className: "text-[17px] font-bold leading-none tracking-tight text-slate-900 sm:text-[18px]", children: "IGESC" })
                ]
              }
            ),
            /* @__PURE__ */ jsx(
              "nav",
              {
                className: "hidden min-w-0 flex-1 items-center justify-center gap-1 xl:flex",
                "aria-label": "Principal",
                onMouseLeave: () => setOpenDesktopMenu(null),
                children: primaryItems.map((item) => /* @__PURE__ */ jsxs(
                  "div",
                  {
                    className: "relative",
                    onMouseEnter: () => setOpenDesktopMenu(item.dropdown ? item.text : null),
                    children: [
                      item.dropdown ? /* @__PURE__ */ jsxs(Link, { href: item.href, className: NAV_LINK, children: [
                        /* @__PURE__ */ jsx("span", { className: "inline-flex shrink-0", children: item.icon }),
                        /* @__PURE__ */ jsx("span", { children: item.text }),
                        /* @__PURE__ */ jsx(
                          AiOutlineDown,
                          {
                            className: `h-3 w-3 shrink-0 transition-transform ${openDesktopMenu === item.text ? "rotate-180" : ""}`
                          }
                        )
                      ] }) : /* @__PURE__ */ jsx(NavLink, { item, className: NAV_LINK }),
                      item.dropdown && openDesktopMenu === item.text && /* @__PURE__ */ jsx(
                        "div",
                        {
                          className: `absolute top-full z-50 pt-1.5 ${item.alignRight ? "right-0" : "left-0"}`,
                          children: /* @__PURE__ */ jsxs(
                            "div",
                            {
                              className: `overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl ${item.wideDropdown ? "w-[36rem] max-w-[85vw]" : "w-72"}`,
                              children: [
                                /* @__PURE__ */ jsx(
                                  "div",
                                  {
                                    className: `max-h-[72vh] overflow-y-auto p-2 ${item.wideDropdown ? "grid grid-cols-2 gap-1" : "space-y-0.5"}`,
                                    children: item.dropdown.map((dropdownItem) => /* @__PURE__ */ jsxs(
                                      Link,
                                      {
                                        href: dropdownItem.href,
                                        onClick: () => setOpenDesktopMenu(null),
                                        className: "group block rounded-lg px-3 py-2 transition-colors hover:bg-sky-50/80",
                                        children: [
                                          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-2", children: [
                                            /* @__PURE__ */ jsx("span", { className: "text-[13px] font-semibold text-slate-800 group-hover:text-[#00a5cf]", children: dropdownItem.name }),
                                            dropdownItem.isNew && /* @__PURE__ */ jsx("span", { className: "rounded bg-[#072030] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#7dd3fc]", children: "Novo" })
                                          ] }),
                                          dropdownItem.desc && /* @__PURE__ */ jsx("p", { className: "mt-0.5 line-clamp-1 text-[11px] text-slate-500", children: dropdownItem.desc })
                                        ]
                                      },
                                      dropdownItem.href + dropdownItem.name
                                    ))
                                  }
                                ),
                                item.dropdownFooter && /* @__PURE__ */ jsx("div", { className: "border-t border-slate-100 bg-slate-50 px-4 py-2.5", children: /* @__PURE__ */ jsx(
                                  Link,
                                  {
                                    href: item.dropdownFooter.href,
                                    onClick: () => setOpenDesktopMenu(null),
                                    className: "text-xs font-semibold text-[#072030] hover:text-[#00a5cf]",
                                    children: item.dropdownFooter.label
                                  }
                                ) })
                              ]
                            }
                          )
                        }
                      )
                    ]
                  },
                  item.text
                ))
              }
            ),
            /* @__PURE__ */ jsxs("div", { className: "flex shrink-0 items-center gap-1.5 sm:gap-2", children: [
              /* @__PURE__ */ jsx("div", { className: "hidden items-center gap-0.5 md:flex", children: supportItems.map((item) => /* @__PURE__ */ jsx(
                Link,
                {
                  href: item.href,
                  className: "inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-50 hover:text-[#00a5cf]",
                  title: item.text,
                  "aria-label": item.text,
                  children: item.icon
                },
                item.text
              )) }),
              (user == null ? void 0 : user.id) ? /* @__PURE__ */ jsx(
                Link,
                {
                  href: "/profile",
                  className: "inline-flex h-9 w-9 items-center justify-center",
                  children: /* @__PURE__ */ jsx(
                    "img",
                    {
                      src: ((_a = user.user_profile) == null ? void 0 : _a.image) || "/img/avatar-placeholder.svg",
                      alt: "Perfil",
                      className: "h-8 w-8 rounded-full border border-slate-200 object-cover"
                    }
                  )
                }
              ) : /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsx(
                  "a",
                  {
                    href: SIGESC_ADMIN_LOGIN_URL,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "inline-flex h-9 items-center rounded-lg bg-[#00a5cf] px-3 text-[13px] font-semibold leading-none text-white transition-colors hover:bg-[#0090b5] sm:px-3.5",
                    children: "Entrar"
                  }
                ),
                /* @__PURE__ */ jsx(
                  "a",
                  {
                    href: SIGESC_GETTING_STARTED_URL,
                    target: "_blank",
                    rel: "noreferrer",
                    className: "hidden h-9 items-center rounded-lg border border-slate-300 px-3 text-[13px] font-semibold leading-none text-slate-700 transition-colors hover:border-[#00a5cf] hover:text-[#00a5cf] sm:inline-flex",
                    children: "Testar"
                  }
                )
              ] }),
              /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => setIsMenuOpen((open) => !open),
                  className: "inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#00a5cf] xl:hidden",
                  "aria-label": isMenuOpen ? "Fechar menu" : "Abrir menu",
                  "aria-expanded": isMenuOpen,
                  type: "button",
                  children: isMenuOpen ? /* @__PURE__ */ jsx(AiOutlineClose, { className: "h-5 w-5" }) : /* @__PURE__ */ jsx(AiOutlineMenu, { className: "h-5 w-5" })
                }
              )
            ] })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "h-[5.75rem] sm:h-[6.25rem]", "aria-hidden": "true" }),
    /* @__PURE__ */ jsx(AnimatePresence, { children: isMenuOpen && /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(
        motion.button,
        {
          type: "button",
          "aria-label": "Fechar menu",
          initial: { opacity: 0 },
          animate: { opacity: 0.45 },
          exit: { opacity: 0 },
          className: "fixed inset-0 z-[60] bg-slate-900 xl:hidden",
          onClick: closeMenu
        }
      ),
      /* @__PURE__ */ jsxs(
        motion.aside,
        {
          initial: { x: "100%" },
          animate: { x: 0 },
          exit: { x: "100%" },
          transition: { type: "spring", damping: 28, stiffness: 280 },
          className: "fixed inset-y-0 right-0 z-[70] flex w-full max-w-[21rem] flex-col bg-white shadow-2xl xl:hidden",
          children: [
            /* @__PURE__ */ jsxs("div", { className: "flex h-14 items-center justify-between border-b border-slate-100 px-4", children: [
              /* @__PURE__ */ jsxs(
                Link,
                {
                  href: "/",
                  className: "flex items-center gap-2",
                  onClick: closeMenu,
                  children: [
                    /* @__PURE__ */ jsx("span", { className: "inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#00a5cf] text-[15px] font-bold text-white", children: "S" }),
                    /* @__PURE__ */ jsx("span", { className: "text-[17px] font-bold leading-none text-slate-900", children: "IGESC" })
                  ]
                }
              ),
              /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: closeMenu,
                  type: "button",
                  className: "inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100",
                  "aria-label": "Fechar",
                  children: /* @__PURE__ */ jsx(AiOutlineClose, { className: "h-5 w-5" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "border-b border-slate-100 bg-[#072030] px-4 py-3 text-center text-white", children: [
              /* @__PURE__ */ jsx("p", { className: "text-[11px] font-semibold uppercase tracking-[0.12em] text-sky-100", children: SIGESC_AGT_CERT_LABEL }),
              /* @__PURE__ */ jsx("p", { className: "mt-1 font-mono text-[13px] font-bold tracking-wider text-amber-200", children: SIGESC_AGT_CERT_NUMBER })
            ] }),
            /* @__PURE__ */ jsxs(
              "nav",
              {
                className: "flex-1 overflow-y-auto overscroll-contain px-3 py-3",
                "aria-label": "Mobile",
                children: [
                  /* @__PURE__ */ jsx("div", { className: "space-y-0.5", children: mobileItems.map((item) => /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx(
                      NavLink,
                      {
                        item,
                        className: MOBILE_LINK,
                        onClick: closeMenu
                      }
                    ),
                    item.dropdown && /* @__PURE__ */ jsx("div", { className: "mb-1 ml-8 space-y-0.5 border-l border-slate-200 pl-3", children: item.dropdown.map((dropdownItem) => /* @__PURE__ */ jsxs(
                      Link,
                      {
                        href: dropdownItem.href,
                        className: "flex min-h-9 items-center justify-between pr-2 text-[13.5px] font-medium text-slate-600 transition-colors hover:text-[#00a5cf]",
                        onClick: closeMenu,
                        children: [
                          /* @__PURE__ */ jsx("span", { className: "truncate", children: dropdownItem.name }),
                          dropdownItem.isNew && /* @__PURE__ */ jsx("span", { className: "ml-1 rounded bg-[#072030] px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#7dd3fc]", children: "Novo" })
                        ]
                      },
                      dropdownItem.href + dropdownItem.name
                    )) })
                  ] }, item.text)) }),
                  /* @__PURE__ */ jsxs("div", { className: "mt-4 border-t border-slate-200 pt-3", children: [
                    /* @__PURE__ */ jsx("p", { className: "mb-1 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400", children: "Suporte & Recursos" }),
                    supportItems.map((item) => /* @__PURE__ */ jsxs(
                      Link,
                      {
                        href: item.href,
                        className: MOBILE_LINK,
                        onClick: closeMenu,
                        children: [
                          /* @__PURE__ */ jsx("span", { className: "inline-flex shrink-0 text-[#00a5cf]", children: item.icon }),
                          /* @__PURE__ */ jsx("span", { children: item.text })
                        ]
                      },
                      item.text
                    ))
                  ] }),
                  !(user == null ? void 0 : user.id) && /* @__PURE__ */ jsxs("div", { className: "mt-4 space-y-2 border-t border-slate-200 pt-4", children: [
                    /* @__PURE__ */ jsx(
                      "a",
                      {
                        href: SIGESC_ADMIN_LOGIN_URL,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "flex h-11 items-center justify-center rounded-lg bg-[#00a5cf] text-[15px] font-semibold text-white hover:bg-[#0090b5]",
                        onClick: closeMenu,
                        children: "Entrar"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      "a",
                      {
                        href: SIGESC_GETTING_STARTED_URL,
                        target: "_blank",
                        rel: "noreferrer",
                        className: "flex h-11 items-center justify-center rounded-lg border border-slate-300 text-[15px] font-semibold text-slate-700 hover:border-[#00a5cf] hover:text-[#00a5cf]",
                        onClick: closeMenu,
                        children: "Começar avaliação gratuita"
                      }
                    )
                  ] })
                ]
              }
            )
          ]
        }
      )
    ] }) })
  ] });
};
export {
  FooterComponent as F,
  HeaderComponent as H,
  SIGESC_ADMIN_LOGIN_URL as S,
  SIGESC_AGT_CERT_NUMBER as a,
  SIGESC_GETTING_STARTED_URL as b,
  SIGESC_WHATSAPP_URL as c,
  decorateOutboundUrl as d,
  ecosystemProducts as e,
  features as f,
  getCookieConsent as g,
  getStoredAttribution as h,
  buildContextualWhatsAppUrl as i,
  SIGESC_WHATSAPP_DISPLAY as j,
  SIGESC_MARKETPLACE_HOME_URL as k,
  SIGESC_ADMIN_URL as l,
  performanceMetrics as p,
  trackEvent as t
};
