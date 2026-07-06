import { useEffect } from "react";

export default function useStockGroupShortcuts({

  openCreate,

  closeModal,

  focusSearch,

}) {

  useEffect(() => {

    const handleKeyDown = (e) => {

      // ALT + S
      if (e.altKey && e.key.toLowerCase() === "s") {

        e.preventDefault();

        openCreate();

      }

      // ESC
      if (e.key === "Escape") {

        closeModal();

      }

      // CTRL + F
      if (e.ctrlKey && e.key.toLowerCase() === "f") {

        e.preventDefault();

        focusSearch();

      }

    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {

      window.removeEventListener("keydown", handleKeyDown);

    };

  }, [openCreate, closeModal, focusSearch]);

}