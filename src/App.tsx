import React, { useState } from "react";

import Address from "@/components/Address/Address";
import AddressBook from "@/components/AddressBook/AddressBook";
import Button from "@/components/Button/Button";
import Radio from "@/components/Radio/Radio";
import Section from "@/components/Section/Section";
import useFormFields from "@/hooks/useFormFields";
import FindAddressForm from "@/components/FindAddressForm/FindAddressForm";
import PersonInfoForm from "@/components/PersonInfoForm/PersonInfoForm";

import { Address as AddressType, ErrorProps } from "./types";
import styles from "./App.module.css";

function App() {
  const { values, onHandleChange, reset } = useFormFields({
    postCode: "",
    houseNumber: "",
    firstName: "",
    lastName: "",
    selectedAddress: "",
  });

  const { postCode, houseNumber, firstName, lastName, selectedAddress } =
    values;

  const [error, setError] = useState<ErrorProps | null>({
    type: "",
    message: "",
  });
  const [addresses, setAddresses] = useState<AddressType[]>([]);
  const [loading, setLoading] = useState(false);

  const clearAll = () => {
    reset();
    setAddresses([]);
    setError(null);
  };

  return (
    <main className={styles.container}>
      <Section>
        <h1>
          Create your own address book!
          <br />
          <small>
            Enter an address by postcode, add personal info and done! 👏
          </small>
        </h1>
        <div className={styles.formWrapper}>
          {/* Address Form */}
          <FindAddressForm
            postCode={postCode}
            houseNumber={houseNumber}
            setAddresses={setAddresses}
            setLoading={setLoading}
            loading={loading}
            onChange={onHandleChange}
            error={error}
            setError={setError}
          />
          {/* Loading spinner / Address list */}
          {loading ? (
            <div className={styles.spinnerContainer}>
              <span
                className={styles.spinner}
                aria-label="loading"
                role="status"
              />
            </div>
          ) : (
            addresses.map((address) => (
              <Radio
                key={address.id}
                name="selectedAddress"
                id={address.id}
                onChange={onHandleChange}
              >
                <Address {...address} />
              </Radio>
            ))
          )}
          {/* Person Info Form  */}
          {selectedAddress && (
            <PersonInfoForm
              firstName={firstName}
              lastName={lastName}
              addresses={addresses}
              selectedAddress={selectedAddress}
              onChange={onHandleChange}
              error={error}
              setError={setError}
            />
          )}
        </div>
        <Button type="button" variant="secondary" onClick={clearAll}>
          Clear all fields
        </Button>
      </Section>
      <Section variant="dark">
        <AddressBook />
      </Section>
    </main>
  );
}

export default App;
