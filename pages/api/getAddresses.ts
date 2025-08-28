import type { NextApiRequest, NextApiResponse } from "next";

import generateMockAddresses from "../../src/utils/generateMockAddresses";
import { verifyAddressQuery } from "../../src/utils/errorValidation";

export interface RawAddress {
  city: string;
  houseNumber: string;
  postcode: string;
  street: string;
  lat: number;
  long: number;
}

/**
 * This function creates a delay.
 */
const sleep = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

const getAddresses = async (
  postcode: string,
  streetnumber: string
): Promise<RawAddress[] | null> => {
  // Generate mock addresses using the existing utility
  const mockAddresses = generateMockAddresses(postcode, streetnumber);

  if (mockAddresses) {
    // delay for loading the address
    await sleep(500);

    return mockAddresses;
  }

  return null; // retuns null if addresses is not found
};

export default async function handle(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const validationError = verifyAddressQuery(req.query);
  if (validationError) {
    return res.status(400).send(validationError);
  }

  // Safely extract validated query parameters, guaranteed to be strings after prior validation
  const { postcode, streetnumber } = req.query;
  const postcodeStr = Array.isArray(postcode) ? postcode[0] : postcode;
  const streetnumberStr = Array.isArray(streetnumber)
    ? streetnumber[0]
    : streetnumber;

  try {
    // Invoke the service to fetch addresses using validated inputs
    const addresses = await getAddresses(postcodeStr!, streetnumberStr!);

    // Return successful response if addresses are found
    if (addresses) {
      return res.status(200).json({
        status: "ok",
        details: addresses,
      });
    } else {
      return res.status(404).json({
        status: "error",
        // DO NOT MODIFY MSG - used for grading
        errormessage: "No results found!",
      });
    }
  } catch (error) {
    // error handling.
    return res.status(500).json({
      status: "error",
      errormessage: "Internal server error occurred while searching addresses",
    });
  }
}
