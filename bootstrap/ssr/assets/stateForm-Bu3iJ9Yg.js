import { jsx } from "react/jsx-runtime";
import { createContext, useContext, useState } from "react";
const StateChatToggleContext = createContext(void 0);
const StateChatToggleProvider = ({ children }) => {
  const [stateToggleChat, setStateToggleChat] = useState(false);
  return /* @__PURE__ */ jsx(StateChatToggleContext.Provider, { value: { stateToggleChat, setStateToggleChat }, children });
};
const useStateChatToggle = () => {
  const context = useContext(StateChatToggleContext);
  if (!context) {
    throw new Error("useStateChatToggle must be used within a StateChatToggleProvider");
  }
  return context;
};
const loggedUserContext = createContext(void 0);
const useLoggedUser = () => {
  const context = useContext(loggedUserContext);
  if (!context) {
    throw new Error("useFormState deve ser usado dentro de um FormStateProvider");
  }
  return context;
};
const UserLoggedProvider = ({ children }) => {
  const [local, setLocal] = useState("en");
  const [user, setUser] = useState();
  return /* @__PURE__ */ jsx(StateChatToggleProvider, { children: /* @__PURE__ */ jsx(loggedUserContext.Provider, { value: { user, setUser, local, setLocal }, children }) });
};
const FormStateContext = createContext(void 0);
const useFormState = () => {
  const context = useContext(FormStateContext);
  if (!context) {
    throw new Error("useFormState deve ser usado dentro de um FormStateProvider");
  }
  return context;
};
const FormStateProvider = ({ children }) => {
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  return /* @__PURE__ */ jsx(FormStateContext.Provider, { value: { isFormSubmitted, setIsFormSubmitted }, children });
};
export {
  FormStateProvider as F,
  UserLoggedProvider as U,
  useStateChatToggle as a,
  useLoggedUser as b,
  useFormState as u
};
