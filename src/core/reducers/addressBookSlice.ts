import { Address, DuplicateCheckType } from "@/types";
import { createSelector, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";

// Define a type for the slice state
interface CounterState {
  addresses: Address[];
}

// Define the initial state using that type
const initialState: CounterState = {
  addresses: [],
};

// validate address duplication.
// INFO: We can move this to utils
export const checkDuplicateAddress = (
  addresses: Address[],
  newAddress: Address
): DuplicateCheckType => {
  const normalizeAddress = (addr: Address) =>
    `${addr.firstName.toLowerCase().trim()}_${addr.lastName
      .toLowerCase()
      .trim()}_${addr.street.toLowerCase().trim()}_${addr.city
      .toLowerCase()
      .trim()}_${addr.postcode}`;

  const newAddressKey = normalizeAddress(newAddress);
  const AddressList = addresses.find(
    (addr) => normalizeAddress(addr) === newAddressKey
  );

  if (AddressList) {
    return {
      isDuplicate: true,
      AddressList,
      isPersonExists: true,
    };
  }

  // Check if person exists with different address
  const isPersonExists = addresses.some(
    (addr) =>
      addr.firstName.toLowerCase().trim() ===
        newAddress.firstName.toLowerCase().trim() &&
      addr.lastName.toLowerCase().trim() ===
        newAddress.lastName.toLowerCase().trim()
  );

  return {
    isDuplicate: false,
    isPersonExists,
  };
};

export const addressBookSlice = createSlice({
  name: "address",
  // The state type is automatically inferred from the initialState passed to createSlice
  initialState,
  reducers: {
    addAddress: (state, action: PayloadAction<Address>) => {
      /** TODO: Prevent duplicate addresses */
      const duplicateCheck = checkDuplicateAddress(
        state.addresses,
        action.payload
      );
      if (!duplicateCheck.isDuplicate) {
        state.addresses.push(action.payload);
      }
    },
    removeAddress: (state, action: PayloadAction<string>) => {
      state.addresses = state.addresses.filter(
        (address) => address.id !== action.payload
      );
      /** TODO: Write a state update which removes an address from the addresses array. */
    },
    updateAddresses: (state, action: PayloadAction<Address[]>) => {
      // INFO: compare savedd address and current address to avoid triggering re-render
      if (JSON.stringify(state.addresses) === JSON.stringify(action.payload)) {
        return state;
      }
      state.addresses = action.payload;
    },
  },
});

export const { addAddress, removeAddress, updateAddresses } =
  addressBookSlice.actions;

//  Other code such as selectors can use the imported `RootState` type
export const selectAddress = (state: RootState) => state.addressBook.addresses;

//  Get grouped addresses by person using createSelector
export const getGroupedAddresses = createSelector(
  [selectAddress],
  (addresses) => {
    const groups = addresses.reduce(
      (acc: { [key: string]: Address[] }, address) => {
        const key = `${address.firstName}_${address.lastName}`;
        if (!acc[key]) {
          acc[key] = [];
        }
        acc[key].push(address);
        return acc;
      },
      {}
    );

    return Object.entries(groups).map(([, addresses]) => ({
      firstName: addresses[0].firstName,
      lastName: addresses[0].lastName,
      addresses: addresses.sort((a, b) => a.street.localeCompare(b.street)),
    }));
  }
);

export default addressBookSlice.reducer;
