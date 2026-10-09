import { api } from "./client";

export type PartnerRegistrationResponse = {
  businessId: string;
  companyName: string;
  fleetCapabilities: string[];
  serviceAreaPostCodes: string[];
};

export type FleetCapability = {
  id: string;
  vehicleType: string;
};

export type PartnerRegistrationInput = {
  emailAddress: string;
  companyName: string;
  companyHouseRegistrationNumber: string;
  insuranceFile: File;
  fleetCapabilitiesIds: string[];
  baseHourlyRate: string;
  mileageRate: string;
};

// PartnerOperationalBounds is deliberately not built here: the collection only shows
// "[object Object]" for it, so its field shape is unconfirmed.
export function buildPartnerRegistrationForm(input: PartnerRegistrationInput) {
  const form = new FormData();
  form.append("EmailAddress", input.emailAddress);
  form.append("BusinessIdentity.CompanyName", input.companyName);
  form.append("BusinessIdentity.CompanyHouseRegistrationNumber", input.companyHouseRegistrationNumber);
  form.append("InsuranceFile", input.insuranceFile);
  form.append("FleetCapabilitiesIds", input.fleetCapabilitiesIds.join(","));
  form.append("PartnerRevenueStructure.BaseHourlyRate", input.baseHourlyRate);
  form.append("PartnerRevenueStructure.MileageRate", input.mileageRate);
  return form;
}

export const partnersApi = {
  register: (formData: FormData) =>
    api.postForm<PartnerRegistrationResponse>("/api/partners/register", formData),

  getFleetCapabilities: (pageNumber = 1, pageSize = 50) =>
    api.get<FleetCapability[]>(
      `/api/partners/fleet-capabilities/all?PageNumber=${pageNumber}&PageSize=${pageSize}`
    ),
};
