export interface Address {
  city: string;
  firstName: string;
  houseNumber: string;
  id: string;
  lastName: string;
  postcode: string;
  street: string;
}

export interface DuplicateCheckType {
  isDuplicate: boolean;
  AddressList?: Address;
  isPersonExists?: boolean;
}
