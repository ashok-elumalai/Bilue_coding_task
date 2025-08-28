import React, { ReactNode } from "react";
import Button from "@/components/Button/Button";

interface FormProps {
  legend: string; // Form title or description
  children: ReactNode; // form rows or custom fields
  onSubmit:
    | ((e: React.FormEvent<HTMLFormElement>) => void)
    | ((e: React.ChangeEvent<HTMLFormElement>) => Promise<void>); // Supports sync or async submit
  error?: string | ReactNode; // Validation or server error message
  submitButtonText?: string;
  submitLoading?: boolean;
  dataTestid?: string;
}

const Form: React.FC<FormProps> = ({
  legend,
  children,
  onSubmit,
  error = "",
  submitButtonText = "Submit",
  submitLoading = false,
  dataTestid = "submit-button",
}) => {
  return (
    <form onSubmit={onSubmit} data-testid={dataTestid}>
      <fieldset>
        {/* title */}
        <legend>{legend}</legend>
        {/* Render all child form fields */}
        {children}
        {error && (typeof error === "string" ? "" : error)}
        {/* Submit button with loading state but its optional */}
        <Button type="submit" loading={submitLoading}>
          {submitButtonText}
        </Button>
      </fieldset>
    </form>
  );
};

export default Form;
