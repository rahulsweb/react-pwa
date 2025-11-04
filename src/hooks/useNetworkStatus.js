import { useState, useEffect } from "react";

export default function useNetworkStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [toast, setToast] = useState({ message: "", type: "", visible: false });

  useEffect(() => {
    const showToast = (message, type) => {
      setToast({ message, type, visible: true });
      setTimeout(() => setToast((prev) => ({ ...prev, visible: false })), 2500);
    };

    const handleOnline = () => {
      setIsOnline(true);
      showToast("Back online 🌐", "online");
    };
    const handleOffline = () => {
      setIsOnline(false);
      showToast("You are offline ⚠️", "offline");
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return { isOnline, toast };
}
