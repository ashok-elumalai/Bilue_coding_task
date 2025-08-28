import { ButtonType, ButtonVariant } from "@/types";
import React, { FunctionComponent } from "react";

import $ from "./Button.module.css";

interface ButtonProps {
  onClick?: () => void;
  type?: ButtonType;
  variant?: ButtonVariant;
  loading?: boolean;
  children: React.ReactNode;
}

const Button: FunctionComponent<ButtonProps> = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
  loading = false,
}) => {
  // Conditional classNames for primary and secondary variants
  const className = `${$.button} ${
    variant === "primary" ? $.primary : $.secondary
  }`;
  return (
    <button className={className} type={type} onClick={onClick}>
      {/* // - Display loading spinner per demo video. NOTE: add data-testid="loading-spinner" for spinner element (used for grading) */}
      {loading ? (
        <span className={$.spinner} data-testid="loading-spinner"></span>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
