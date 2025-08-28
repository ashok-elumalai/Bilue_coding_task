import React, { useEffect } from "react";
import { useAppSelector } from "../../../core/store/hooks";

import useAddressBook from "../../hooks/useAddressBook";
import Address from "../Address/Address";
import Button from "../Button/Button";
import Card from "../Card/Card";
import $ from "./AddressBook.module.css";
import {
  selectAddress,
  getGroupedAddresses,
} from "../../../core/reducers/addressBookSlice";

const AddressBook = () => {
  // Select addresses and grouped addresses from Redux store
  const addresses = useAppSelector(selectAddress);
  const groupedAddresses = useAppSelector(getGroupedAddresses);

  // Custom hook providing actions for address book (remove, load, loading state)
  const { removeAddress, loadSavedAddresses, loading } = useAddressBook();
  const addressBookTitle = `📓 Address book (${addresses.length})`;

  // Load saved addresses on component mount. Note: removed disabled eslint error
  //INFO: It causes re-renders for 10 times but its not because of useEffect, this component is trigger re-renders due to state changes.
  // If you print inside the useEffect it print twice, but if you try printing outside of useEffect it prints 10 times.
  //FIX: I did some changes in reducer (updateAddresses function) now it reduces to 5 times
  //NOTE: in development mode plus and in strictmode app will re-trigger 2times.
  useEffect(() => {
    loadSavedAddresses();
  }, []);

  return (
    <section className={$.addressBook}>
      <h2>{addressBookTitle}</h2>
      {!loading && (
        <div className={$.wrapper}>
          {addresses.length === 0 && <p>No addresses found, try add one 😉</p>}
          {groupedAddresses.map((personInfo, personInfoindex) => {
            const { firstName, lastName } = personInfo;
            return (
              <Card
                key={`${firstName}_${lastName}`}
                data-testid={`personRecord-${personInfoindex}`}
              >
                <div
                  data-testid={`addressRow-${personInfoindex}`}
                  className={$.item}
                >
                  <div>
                    <h3>
                      {firstName} {lastName}
                    </h3>
                  </div>
                </div>
                <div>
                  {personInfo.addresses.map((addressInfo, addressInfoIndex) => {
                    const { id } = addressInfo;
                    return (
                      <div
                        key={id}
                        data-testid={`addressRow-${personInfoindex}-${addressInfoIndex}`}
                      >
                        <div>
                          <Address {...addressInfo} />
                        </div>
                        <div className={$.removeButton}>
                          <Button
                            variant="secondary"
                            onClick={() => removeAddress(id)}
                          >
                            Remove
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default AddressBook;
