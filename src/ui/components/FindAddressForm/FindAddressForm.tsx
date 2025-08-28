import React from "react";
import Form from "@/components/Form/Form";
import InputText from "@/components/InputText/InputText";
import { Address as AddressType, ErrorProps } from "@/types";
import styles from "./FindAddressForm.module.css";
import transformAddress, { RawAddressModel } from "src/core/models/address";
import { validateAddressFields } from "src/utils/errorValidation";
import ErrorMessage from "../ErrorMessage/ErrorMessage";

interface FindAddressFormProps {
  postCode: string;
  houseNumber: string;
  setAddresses: (val: AddressType[]) => void;
  setLoading: (val: boolean) => void;
  loading: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error: ErrorProps | null;
  setError: (val: ErrorProps | null) => void;
}

const FindAddressForm: React.FC<FindAddressFormProps> = ({
  postCode,
  houseNumber,
  setAddresses,
  setLoading,
  loading,
  onChange,
  error,
  setError,
}) => {
  // Fetch addresses from API and transform to AddressType
  const fetchAddresses = async (postcode: string, streetnumber: string) => {
    const baseUrl = process.env.NEXT_PUBLIC_URL;
    const url = `${baseUrl}/api/getAddresses?postcode=${postcode}&streetnumber=${streetnumber}`;
    const response = await fetch(url);

    if (!response.ok) throw new Error("Failed to fetch addresses");

    const data = await response.json();
    if (!data || !Array.isArray(data?.details)) {
      throw new Error("Invalid response format from server");
    }

    return data.details.map((raw: RawAddressModel) => transformAddress(raw));
  };

  // Handle form submission
  const handleAddressSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setAddresses([]); // Clear previous results

    // Validate form fields before calling API
    const validationError = validateAddressFields({ postCode, houseNumber });
    if (validationError)
      return setError({ type: "addressForm", message: validationError });

    try {
      setLoading(true);
      const results = await fetchAddresses(postCode, houseNumber);
      setAddresses(results); // Update parent with fetched addresses
    } catch (err: any) {
      setError({
        type: "addressForm",
        message: err.message ?? "Something went wrong while fetching addresses",
      });
    } finally {
      setLoading(false);
    }
  };
  return (
    <Form
      legend="🏠 Find an address"
      onSubmit={handleAddressSubmit}
      submitButtonText="Find Address"
      submitLoading={loading}
      dataTestid="submit-button"
      error={
        error?.type === "addressForm" ? (
          <ErrorMessage
            message={error?.message}
            role="alert"
            aria-live="polite"
            data-testid="error-message"
          />
        ) : (
          ""
        )
      }
    >
      <div className={styles.formRow}>
        <InputText
          name="postCode"
          onChange={onChange}
          placeholder="Post Code"
          value={postCode}
          dataTestid="postcode-input"
        />
      </div>
      <div className={styles.formRow}>
        <InputText
          name="houseNumber"
          onChange={onChange}
          value={houseNumber}
          placeholder="House Number"
          dataTestid="housenumber-input"
        />
      </div>
    </Form>
  );
};

export default FindAddressForm;
