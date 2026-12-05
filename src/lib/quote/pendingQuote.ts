import { quoteApi, type EliteServiceSelection } from "@/lib/api/quote";

export type PendingQuote = {
  departureAddress: string;
  destinationAddress: string;
  departureDate: string;
  propertyTypeName: string;
  residenceScaleId: string | null;
  floorLevel: number;
  hasMechanicalLiftAccess: boolean;
  eliteServiceName: string;
  eliteServices: EliteServiceSelection[];
  mediaFiles: File[];
};

let pending: PendingQuote | null = null;

export const setPendingQuote = (quote: PendingQuote) => {
  pending = quote;
};

export const getPendingQuote = () => pending;

export const clearPendingQuote = () => {
  pending = null;
};

// Dates are read as MM/DD/YYYY (the form's placeholder), but an unambiguous DD/MM/YY(YY)
// entry such as 22/10/26 is accepted too. Separators / - . and 2-digit years are allowed.
// Times accept HH:MM or HH/MM.
function parseMovingDate(date: string) {
  const d = date.trim().match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2}|\d{4})$/);
  if (!d) return null;
  let month = Number(d[1]);
  let day = Number(d[2]);
  if (month > 12 && day <= 12) [month, day] = [day, month];
  const year = d[3].length === 2 ? 2000 + Number(d[3]) : Number(d[3]);
  const check = new Date(year, month - 1, day);
  const valid =
    check.getFullYear() === year && check.getMonth() === month - 1 && check.getDate() === day;
  return valid ? { year, month, day } : null;
}

function parseMovingTime(time: string) {
  const t = time.trim().match(/^(\d{1,2})[:/.](\d{2})$/);
  if (!t) return null;
  const hours = Number(t[1]);
  const minutes = Number(t[2]);
  return hours <= 23 && minutes <= 59 ? { hours, minutes } : null;
}

export function toDepartureIso(date: string, time: string): string | null {
  const d = parseMovingDate(date);
  const t = parseMovingTime(time);
  if (!d || !t) return null;
  return new Date(d.year, d.month - 1, d.day, t.hours, t.minutes).toISOString();
}

export const isValidMovingDate = (date: string) => parseMovingDate(date) !== null;
export const isValidMovingTime = (time: string) => parseMovingTime(time) !== null;

const pad = (n: number, width = 2) => String(n).padStart(width, "0");

// Conversions between the form's typed text and the values native date/time pickers use.
export function movingDateToInputValue(date: string) {
  const d = parseMovingDate(date);
  return d ? `${pad(d.year, 4)}-${pad(d.month)}-${pad(d.day)}` : "";
}

export function inputValueToMovingDate(value: string) {
  const [year, month, day] = value.split("-");
  return year && month && day ? `${month}/${day}/${year}` : "";
}

export function movingTimeToInputValue(time: string) {
  const t = parseMovingTime(time);
  return t ? `${pad(t.hours)}:${pad(t.minutes)}` : "";
}

// Signed-in users use the user endpoints; guests are identified by their email address.
const sameName = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

// The property-type and elite-service ids come from the API. If they weren't loaded when the
// form was filled in (e.g. the server was briefly unreachable), fetch them again here so a
// real connection error surfaces instead of a misleading "couldn't match" message.
async function resolveIds(quote: PendingQuote) {
  let residenceScaleId = quote.residenceScaleId;
  let eliteServices = quote.eliteServices;
  let residenceScalesUnavailable = false;

  if (!residenceScaleId) {
    const scales = await quoteApi.getResidenceScales();
    if (scales.length === 0) {
      // Distinct from "no name matched" below: with zero scales returned, reselecting the
      // property type can never help - there's nothing to match against.
      residenceScalesUnavailable = true;
    } else {
      residenceScaleId = scales.find((s) => sameName(s.name, quote.propertyTypeName))?.id ?? null;
    }
  }
  if (!eliteServices.length) {
    const services = await quoteApi.getEliteServices();
    eliteServices = services.map((s) => ({
      eliteServiceId: s.id,
      isSelected: !!quote.eliteServiceName && sameName(s.name, quote.eliteServiceName),
    }));
  }
  return { residenceScaleId, eliteServices, residenceScalesUnavailable };
}

export async function submitPendingQuote(quote: PendingQuote, guestEmail: string | null) {
  const { residenceScaleId, eliteServices, residenceScalesUnavailable } = await resolveIds(quote);
  if (!residenceScaleId) {
    throw new Error(
      residenceScalesUnavailable
        ? "Property types aren't available right now. Please try again in a few minutes."
        : "We couldn't match your property type. Please reselect it and try again."
    );
  }

  const payload = {
    route: {
      departureAddress: quote.departureAddress,
      destinationAddress: quote.destinationAddress,
      departureDate: quote.departureDate,
    },
    home: {
      residenceScaleId,
      floorLevel: quote.floorLevel,
      hasMechanicalLiftAccess: quote.hasMechanicalLiftAccess,
    },
    addOns: { eliteServices },
  };

  if (guestEmail) {
    await quoteApi.requestGuestQuote({ ...payload, emailAddress: guestEmail });
    if (quote.mediaFiles.length) {
      await quoteApi.uploadGuestMediaEvidence(guestEmail, quote.mediaFiles);
    }
  } else {
    await quoteApi.requestUserQuote(payload);
    if (quote.mediaFiles.length) {
      await quoteApi.uploadUserMediaEvidence(quote.mediaFiles);
    }
  }

  clearPendingQuote();
}
