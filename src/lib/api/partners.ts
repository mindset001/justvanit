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
  // The service areas (cities/postcodes) the partner operates in. Required by the API —
  // omitting it entirely fails validation with "The PartnerOperationalBounds field is required."
  operationalBounds: string[];
  baseHourlyRate: string;
  mileageRate: string;
};

// PartnerOperationalBounds is an array of { ServiceAreaPostCodes: string[] } (confirmed via the
// live /swagger/v1/swagger.json). ASP.NET's form binder needs the indexed/dotted key convention
// below for a FromForm array of complex objects; there's only one UI list of areas, so it all
// goes into a single bound entry at index 0.
export function buildPartnerRegistrationForm(input: PartnerRegistrationInput) {
  const form = new FormData();
  form.append("EmailAddress", input.emailAddress);
  form.append("BusinessIdentity.CompanyName", input.companyName);
  form.append("BusinessIdentity.CompanyHouseRegistrationNumber", input.companyHouseRegistrationNumber);
  form.append("InsuranceFile", input.insuranceFile);
  input.fleetCapabilitiesIds.forEach((id) => form.append("FleetCapabilitiesIds", id));
  input.operationalBounds.forEach((area, i) =>
    form.append(`PartnerOperationalBounds[0].ServiceAreaPostCodes[${i}]`, area)
  );
  form.append("PartnerRevenueStructure.BaseHourlyRate", input.baseHourlyRate);
  form.append("PartnerRevenueStructure.MileageRate", input.mileageRate);
  return form;
}

export const partnersApi = {
  register: (formData: FormData) =>
    api.postForm<PartnerRegistrationResponse>("/api/partners/register", formData),

  getFleetCapabilities: (pageNumber = 1, pageSize = 50) =>
    api.getList<FleetCapability>(
      `/api/partners/fleet-capabilities/all?PageNumber=${pageNumber}&PageSize=${pageSize}`
    ),
};
