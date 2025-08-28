import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import FindAddressForm from "./FindAddressForm";
import { validateAddressFields } from "src/utils/errorValidation";

// Mock dependencies
jest.mock("../../../utils/errorValidation", () => ({
  validateAddressFields: jest.fn(),
}));

jest.mock("src/utils/errorValidation");

jest.mock("../../../core/models/address", () => ({
  __esModule: true,
  default: jest.fn((raw) => ({ id: raw.id, street: raw.street })),
}));

const mockValidateAddressFields = require("../../../utils/errorValidation")
  .validateAddressFields as jest.Mock;

describe("FindAddressForm", () => {
  const defaultProps = {
    postCode: "",
    houseNumber: "",
    setAddresses: jest.fn(),
    setLoading: jest.fn(),
    loading: false,
    onChange: jest.fn(),
    error: null,
    setError: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();

    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            details: [{ id: "1", street: "Test Street" }],
          }),
      })
    ) as jest.Mock;
  });

  afterEach(() => {
    jest.resetAllMocks();
    delete (global as any).fetch; // restore fetch
  });

  it("renders input fields and submit button", () => {
    render(<FindAddressForm {...defaultProps} />);

    expect(screen.getByTestId("postcode-input")).toBeInTheDocument();
    expect(screen.getByTestId("housenumber-input")).toBeInTheDocument();
    expect(screen.getByTestId("submit-button")).toBeInTheDocument();
  });

  it("shows validation error if fields are invalid", async () => {
    (validateAddressFields as jest.Mock).mockReturnValue(
      "Postcode is required"
    );

    render(<FindAddressForm {...defaultProps} />);

    fireEvent.submit(screen.getByTestId("submit-button"));

    await waitFor(() => {
      expect(defaultProps.setError).toHaveBeenCalledWith({
        type: "addressForm",
        message: "Postcode is required",
      });
    });
  });

  //   it("fetches and sets addresses when valid data is submitted", async () => {
  //     // Mock validation to succeed
  //     (validateAddressFields as jest.Mock) = jest.fn(() => null);

  //     // Mock fetch to simulate failure
  //     global.fetch = jest.fn(() =>
  //       Promise.resolve({
  //         ok: false,
  //         statusText: "Internal Server Error",
  //       })
  //     ) as jest.Mock;
  //     render(<FindAddressForm {...defaultProps} />);

  //     fireEvent.change(screen.getByTestId("postcode-input"), {
  //       target: { value: "12345" },
  //     });
  //     fireEvent.change(screen.getByTestId("housenumber-input"), {
  //       target: { value: "10" },
  //     });

  //     fireEvent.submit(screen.getByTestId("submit-button"));

  //     await waitFor(() => {
  //       expect(defaultProps.setLoading).toHaveBeenCalledWith(true);
  //       expect(defaultProps.setAddresses).toHaveBeenCalledWith([
  //         { id: "1", street: "Test Street" },
  //       ]);
  //       expect(defaultProps.setLoading).toHaveBeenCalledWith(false);
  //     });
  //   });

  it("handles fetch failure gracefully", async () => {
    // Mock validation to succeed
    (validateAddressFields as jest.Mock) = jest.fn(() => null);

    // Mock fetch to simulate failure
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
        statusText: "Internal Server Error",
      })
    ) as jest.Mock;

    render(
      <FindAddressForm {...defaultProps} postCode="12345" houseNumber="10" />
    );

    fireEvent.submit(screen.getByTestId("submit-button"));

    // Wait for async setError call
    await waitFor(() => {
      expect(defaultProps.setError).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "addressForm",
          message: "Failed to fetch addresses",
        })
      );
    });

    delete (global as any).fetch;
  });
});
