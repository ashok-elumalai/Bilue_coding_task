// DO NOT MODIFY

export interface AddressModel {
  city: string;
  firstName: string;
  houseNumber: string;
  id: string;
  lastName: string;
  postcode: string;
  street: string;
}

export interface RawAddressModel extends AddressModel {
  lat: string;
  long: string;
}

export default function transformAddress(data: RawAddressModel): AddressModel {
  const {
    firstName,
    lastName,
    city,
    houseNumber,
    lat,
    long,
    postcode,
    street,
  } = data;
  return {
    city: city || "",
    firstName: firstName || "",
    houseNumber: houseNumber || "",
    id: `${data.firstName}_${data.lastName}_${data.houseNumber}_${data.postcode}`,
    lastName: lastName || "",
    postcode: postcode || "",
    street: street || "",
  };
}
