import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import PersonInfoForm from "./PersonInfoForm";
import { validateNameFields } from "src/utils/errorValidation";
import useAddressBook from "@/hooks/useAddressBook";
import { Address } from "@/types";
import { useAppSelector } from "src/core/store/hooks";
import { checkDuplicateAddress } from "src/core/reducers/addressBookSlice";

// Mock hooks and dependencies
jest.mock("src/utils/errorValidation", () => ({
  validateNameFields: jest.fn(),
}));

jest.mock("@/hooks/useAddressBook");
jest.mock("src/core/store/hooks");
jest.mock("src/core/reducers/addressBookSlice", () => ({
  checkDuplicateAddress: jest.fn(),
}));

const mockValidateNameFields = validateNameFields as jest.Mock;
const mockUseAddressBook = useAddressBook as jest.Mock;
const mockUseAppSelector = useAppSelector as jest.Mock;
const mockCheckDuplicateAddress = checkDuplicateAddress as jest.Mock;

describe("PersonInfoForm", () => {
  const addAddressMock = jest.fn();

  const defaultProps = {
    firstName: "",
    lastName: "",
    addresses: [
      {
        id: "1",
        street: "Test Street",
        houseNumber: "10",
        postcode: "12345",
        city: "Test City",
        firstName: "", // empty because not yet set
        lastName: "", // empty because not yet set
      },
    ] as Address[],
    selectedAddress: "1",
    onChange: jest.fn(),
    error: null,
    setError: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseAddressBook.mockReturnValue({ addAddress: addAddressMock });
    mockUseAppSelector.mockReturnValue(defaultProps.addresses);
  });

  it("renders input fields and submit button", () => {
    render(<PersonInfoForm {...defaultProps} />);
    expect(screen.getByTestId("firstname-input")).toBeInTheDocument();
    expect(screen.getByTestId("lastname-input")).toBeInTheDocument();
    expect(screen.getByTestId("submit-button")).toBeInTheDocument();
  });

  it("shows validation error if first or last name is missing", async () => {
    mockValidateNameFields.mockReturnValue("First name is required");

    render(<PersonInfoForm {...defaultProps} />);

    fireEvent.submit(screen.getByTestId("submit-button"));

    await waitFor(() => {
      expect(defaultProps.setError).toHaveBeenCalledWith({
        type: "personForm",
        message: "First name is required",
      });
    });
  });

  it("shows error if duplicate address exists", async () => {
    mockValidateNameFields.mockReturnValue(null);
    mockCheckDuplicateAddress.mockReturnValue({ isDuplicate: true });

    render(<PersonInfoForm {...defaultProps} />);

    fireEvent.submit(screen.getByTestId("submit-button"));

    await waitFor(() => {
      expect(defaultProps.setError).toHaveBeenCalledWith({
        type: "personForm",
        message: "This person already has this address in the address book!",
      });
    });
  });

  it("adds address successfully when valid data is submitted", async () => {
    mockValidateNameFields.mockReturnValue(null);
    mockCheckDuplicateAddress.mockReturnValue({ isDuplicate: false });

    render(
      <PersonInfoForm {...defaultProps} firstName="John" lastName="Doe" />
    );

    fireEvent.change(screen.getByTestId("firstname-input"), {
      target: { value: "John" },
    });
    fireEvent.change(screen.getByTestId("lastname-input"), {
      target: { value: "Doe" },
    });

    fireEvent.submit(screen.getByTestId("submit-button"));

    await waitFor(() => {
      expect(addAddressMock).toHaveBeenCalledWith({
        ...defaultProps.addresses[0],
        firstName: "John",
        lastName: "Doe",
      });
    });
  });
});
