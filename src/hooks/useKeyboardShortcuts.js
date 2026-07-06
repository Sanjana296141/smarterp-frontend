import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function useKeyboardShortcuts(
  openSearch,
  closeSearch
) {

  const navigate = useNavigate();

  useEffect(() => {

    const handleKeyDown = (e) => {

      // CTRL + H
      if (e.ctrlKey && e.key.toLowerCase() === "h") {
        e.preventDefault();
        navigate("/dashboard");
      }

      // CTRL + K
      if (e.ctrlKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      }

      // ESC
      if (e.key === "Escape") {
        closeSearch();
      }

      // CTRL + Q
      if (e.ctrlKey && e.key.toLowerCase() === "q") {

        e.preventDefault();

        localStorage.removeItem("token");

        navigate("/login");

      }

      // F1
      if (e.key === "F1") {

        e.preventDefault();

        navigate("/companies");

      }

      // F4

      if (e.key === "F4") {

        e.preventDefault();

        window.open(
          "https://www.google.com/search?q=calculator",
          "_blank"
        );

      }

    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () =>
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

  }, [navigate, openSearch, closeSearch]);

}