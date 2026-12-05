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

export type MovingItemType = {
  id: string;
  itemName: string;
  category: string | null;
  defaultWeight: number | null;
  volumeCategory: string | null;
  isActive: boolean;
};

export type QuoteUserInfo = {
  userId: string;
  fullName: string | null;
  email: string | null;
  phoneNumber: string | null;
  isGuest: boolean;
};

export type QuoteMedia = {
  mediaId: string;
  fileUrl: string | null;
  fileName: string | null;
  fileType: string | null;
  fileSizeBytes: number;
  uploadedAt: string;
};

export type QuoteAcceptance = {
  partnerId: string;
  partnerName: string | null;
  partnerEmail: string | null;
  acceptedAt: string;
  finalPrice: number | null;
  estimatedCompletionDate: string | null;
};

export type QuoteDetail = {
  quoteId: string;
  status: string | null;
  createdAt: string;
  updatedAt: string | null;
  pickupLocation: string | null;
  dropoffLocation: string | null;
  preferredDate: string | null;
  description: string | null;
  roomCount: number | null;
  hasElevator: boolean | null;
  floorAccessible: boolean | null;
  vehicleType: string | null;
  estimatedPrice: number | null;
  userInfo: QuoteUserInfo | null;
  mediaEvidence: QuoteMedia[];
  acceptance: QuoteAcceptance | null;
};

export type AcceptQuotePayload = {
  partnerId: string;
  proposedPrice?: number;
  notes?: string;
  estimatedCompletionDate?: string;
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
    api.getList<EliteService>(
      `/api/quote/elite-services/all?PageNumber=${pageNumber}&PageSize=${pageSize}`
    ),

  getResidenceScales: (pageNumber = 1, pageSize = 50) =>
    api.getList<ResidenceScale>(
      `/api/quote/residence-scales/all?PageNumber=${pageNumber}&PageSize=${pageSize}`
    ),

  // These four lookups 500'd on the live API from 2026-11-09 through 2026-11-17 (reproducible,
  // reported upstream, confirmed fixed 2026-11-17 — the backend team's fix was independently
  // re-verified live). The static fallbacks in QuoteForm.tsx now exist only as a safety net.
  getMovingTypes: () => api.getList<string>("/api/quote/moving-types"),

  getMovingItems: () => api.getList<MovingItemType>("/api/quote/moving-items"),

  getAccessOptions: () => api.getList<string>("/api/quote/access-options-restraints"),

  getSpecialHandlingRequirements: () => api.getList<string>("/api/quote/special-handling-requirements"),

  // Partner-authenticated. Distinct from PartnerController's own
  // /api/partner/requests/{id}/accept (which takes an untyped body per the live spec) — this is
  // the QuoteController's own accept endpoint, and the only one of the two with a confirmed shape.
  acceptQuote: (payload: AcceptQuotePayload) => api.post<QuoteDetail>("/api/quote/accept", payload),

  // Returns 200 live as of 2026-11-17 (previously 500'd); not yet wired to any UI.
  getSchedules: (searchTerm?: string) =>
    api.getList<QuoteDetail>(`/api/quote/schedules${searchTerm ? `?searchTerm=${encodeURIComponent(searchTerm)}` : ""}`),
};
