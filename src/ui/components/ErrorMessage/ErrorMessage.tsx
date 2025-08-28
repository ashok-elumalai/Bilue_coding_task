import React from "react";
import styles from "./ErrorMessage.module.css";

interface ErrorMessageProps {
  id?: string;
  role?: string;
  ariaLive?: "polite" | "assertive" | "off";
  message?: string;
  children?: React.ReactNode;
  dataTestid?: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({
  id,
  role = "alert",
  ariaLive = "polite",
  message,
  children,
  dataTestid = "",
}) => {
  // Don't render anything if there is no message or children
  if (!message && !children) return null;

  // Unicode cross mark used as error icon
  const icon = "\u274C";
  return (
    <div
      id={id}
      role={role}
      aria-live={ariaLive}
      className={styles.errorMessage}
      data-testid={dataTestid}
    >
      <strong className={styles.icon}>{icon}</strong>
      <span>{message || children}</span>
    </div>
  );
};

export default ErrorMessage;
