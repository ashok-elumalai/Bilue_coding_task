import React from "react";
import Form from "@/components/Form/Form";
import InputText from "@/components/InputText/InputText";
import { Address as AddressType, ErrorProps } from "@/types";
import styles from "./PersonInfoForm.module.css";
import { validateNameFields } from "src/utils/errorValidation";
import { checkDuplicateAddress } from "src/core/reducers/addressBookSlice";
import useAddressBook from "@/hooks/useAddressBook";
import { useAppSelector } from "src/core/store/hooks";
import ErrorMessage from "../ErrorMessage/ErrorMessage";

interface PersonInfoFormProps {
  firstName: string;
  lastName: string;
  addresses: AddressType[];
  selectedAddress: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error: ErrorProps | null;
  setError: (val: ErrorProps | null) => void;
}

const PersonInfoForm: React.FC<PersonInfoFormProps> = ({
  firstName,
  lastName,
  addresses,
  selectedAddress,
  onChange,
  error,
  setError,
}) => {
  const { addAddress } = useAddressBook();
  const AddressList = useAppSelector((state) => state.addressBook.addresses);

  // Handle form submission to add a person with selected address
  const handlePersonSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    // Validate first and last name fields
    const validationError = validateNameFields({ firstName, lastName });
    if (validationError)
      return setError({ type: "personForm", message: validationError });

    // Ensure selected address exists
    const foundAddress = addresses.find((a) => a.id === selectedAddress);
    if (!foundAddress)
      return setError({
        type: "personForm",
        message: "Selected address not found",
      });

    // Create new address object with unique ID
    const newAddress: AddressType = {
      ...foundAddress,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      id: `${firstName}_${lastName}_${foundAddress.houseNumber}_${foundAddress.postcode}`,
    };

    // Check for duplicates in existing address book
    const duplicateCheck = checkDuplicateAddress(AddressList, newAddress);

    if (duplicateCheck.isDuplicate) {
      setError({
        type: "personForm",
        message: "This person already has this address in the address book!",
      });
      return;
    }

    // Add new address to the address book
    addAddress({ ...foundAddress, firstName, lastName });
    // NOTE: Optional, clear form fields, its depends based on requirement, But I'm disabled because I'm following design from the video
    // clearAll();
  };
  return (
    <Form
      legend="✏️ Add personal info to address"
      onSubmit={handlePersonSubmit}
      submitButtonText="Add to addressbook"
      dataTestid="submit-button"
      error={
        error?.type === "personForm" ? (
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
          name="firstName"
          placeholder="First Name"
          onChange={onChange}
          value={firstName}
          dataTestid="firstname-input"
        />
      </div>
      <div className={styles.formRow}>
        <InputText
          name="lastName"
          placeholder="Last Name"
          onChange={onChange}
          value={lastName}
          dataTestid="lastname-input"
        />
      </div>
    </Form>
  );
};

export default PersonInfoForm;
