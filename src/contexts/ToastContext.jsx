import { createContext, useState } from "react";
import AppToast from "../components/Toast/Toast";

export const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [message, setMessage] = useState("");
  const [show, setShow] = useState(false);

  function showToast(text) {
    setMessage(text);
    setShow(false);

    setTimeout(() => {
      setShow(true);
    }, 50);
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <AppToast message={message} show={show} />
    </ToastContext.Provider>
  );
}
