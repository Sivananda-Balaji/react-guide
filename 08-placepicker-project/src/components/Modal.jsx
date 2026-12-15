import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

function Modal({ children, isModalOpen, closeModal }) {
  const dialog = useRef();
  useEffect(() => {
    if (isModalOpen) {
      dialog.current.showModal();
    } else {
      dialog.current.close();
    }
  }, [isModalOpen]);

  return createPortal(
    <dialog className="modal" ref={dialog} onClose={closeModal}>
      {isModalOpen ? children : null}
    </dialog>,
    document.getElementById("modal"),
  );
}

export default Modal;
