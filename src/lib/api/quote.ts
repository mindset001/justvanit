import { api } from "./client";

export type QuoteRoute = {
  departureAddress: string;
  destinationAddress: string;
  departureDate: string;
};

export type QuoteHome = {
  residenceScaleId: string;
  floorLevel: number;
  hasMechanicalLiftAccess: boolean;
};

export type EliteServiceSelection = {
  eliteServiceId: string;
  isSelected: boolean;
};

export type QuoteAddOns = {
  eliteServices: EliteServiceSelection[];
};

export type QuoteRequestPayload = {
  route: QuoteRoute;
  home: QuoteHome;
  addOns: QuoteAddOns;
};

export type GuestQuoteRequestPayload = QuoteRequestPayload & {
  emailAddress: string;
};

export type EliteService = {
  id: string;
  name: string;
  description: string;
};

export type ResidenceScale = {
  id: string;
  name: string;
};

function buildMediaForm(files: File[]) {
  const form = new FormData();
  files.forEach((file) => form.append("mediaEvidences", file));
  return form;
}

export const quoteApi = {
  requestUserQuote: (payload: QuoteRequestPayload) =>
    api.post<void>("/api/quote/user/request", payload),

  requestGuestQuote: (payload: GuestQuoteRequestPayload) =>
    api.post<void>("/api/quote/guest-user/request", payload),

  uploadUserMediaEvidence: (files: File[]) =>
    api.postForm<void>("/api/quote/user/media-evidence", buildMediaForm(files)),

  uploadGuestMediaEvidence: (emailAddress: string, files: File[]) =>
    api.postForm<void>(
      `/api/quote/guest-user/media-evidence?emailAddress=${encodeURIComponent(emailAddress)}`,
      buildMediaForm(files)
    ),

  getEliteServices: (pageNumber = 1, pageSize = 50) =>
    api.get<EliteService[]>(
      `/api/quote/elite-services/all?PageNumber=${pageNumber}&PageSize=${pageSize}`
    ),

  getResidenceScales: (pageNumber = 1, pageSize = 50) =>
    api.get<ResidenceScale[]>(
      `/api/quote/residence-scales/all?PageNumber=${pageNumber}&PageSize=${pageSize}`
    ),
};
