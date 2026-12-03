import { useRef, useEffect } from "react";
import { Toast as BootstrapToast } from "bootstrap";

export default function AppToast({ message, show }) {
  const toastRef = useRef(null);

  useEffect(() => {
    if (!toastRef.current) return;

    const toast = BootstrapToast.getOrCreateInstance(toastRef.current, {
      delay: 2500,
    });

    if (show) {
      toast.show();
    }

    return () => toast.dispose();
  }, [show]);

  return (
    <div
      className="position-fixed start-50 translate-middle-x"
      style={{ zIndex: 10000, bottom: "10%", width: "230px" }}
    >
      <div
        ref={toastRef}
        className="toast align-items-center text-white bg-success border-0"
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
      >
        <div className="d-flex">
          <div className="toast-body">{message}</div>

          <button
            type="button"
            className="btn-close btn-close-white me-6 m-auto"
            data-bs-dismiss="toast"
            aria-label="بستن"
          />
        </div>
      </div>
    </div>
  );
}
