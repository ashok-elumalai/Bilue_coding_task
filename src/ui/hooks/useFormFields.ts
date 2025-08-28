import { useState } from "react";

// Generic form hook
// - Manages form state in a reusable way.
// - Keeps implementation minimal, readable, and flexible for most forms.
// - Can easily scale with more features if the app demands it.

type FormFields<T> = {
  values: T;
  onHandleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  reset: () => void;
};

function useFormFields<T extends Record<string, any>>(
  initialValues: T
): FormFields<T> {
  const [values, setValues] = useState<T>(initialValues);

  // Handle input changes by updating state using input "name" as the key
  const onHandleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Reset all fields to their initial values
  const reset = () => setValues(initialValues);

  return { values, onHandleChange, reset };
}

export default useFormFields;

//  INFO: Possible extensions if needed:
// - Add a `setFieldValue(name, value)` method for programmatic updates (e.g. pre-filling or conditional updates).
// - Use `useMemo or useCallback` around `onHandleChange` and `reset` to optimize re-renders when passing handlers to child components.
// - Constrain the generic type to `Record<string, string>` for stricter type safety
//   OR keep it open (`any`) for mixed field types (string, number, boolean).
// - Extend the `onHandleChange` handler to support <select>, <textarea>, or checkboxes
//   with type guards based on input type.
