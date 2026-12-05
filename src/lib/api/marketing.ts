import { api } from "./client";

// ============================================================================================
// UNVERIFIED - both request bodies are untyped `object` in the live Swagger spec, and a
// probe with an empty body returned a raw 500 (no model-validation error to read field names
// off of, unlike Authentication/Tracking/Partner). Field names below just mirror the existing
// UI forms' own state, in the camelCase convention confirmed everywhere else in this API.
// Both endpoints are anonymous, so nothing here needs a token - they just haven't been
// confirmed to accept this exact shape.
// ============================================================================================

export type SubmitContactFormPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

export type SubscribeNewsletterPayload = {
  email: string;
};

export const marketingApi = {
  submitContactForm: (payload: SubmitContactFormPayload) =>
    api.post<unknown>("/api/marketing/contact-form", payload),
  subscribeToNewsletter: (payload: SubscribeNewsletterPayload) =>
    api.post<unknown>("/api/marketing/newsletter-subscribe", payload),
};
