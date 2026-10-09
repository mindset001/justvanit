// Local stand-in for the JustVanIt backend so the frontend can be tested without it.
// Run with `npm run mock:api` (listens on http://localhost:8080, the app's default API URL
// when NEXT_PUBLIC_API_URL is unset). Data is in memory only and resets on restart.
// Request/response shapes follow the backend's Postman collection.
const http = require("http");

const PORT = Number(process.env.MOCK_API_PORT) || 8080;
const TEST_PASSWORD = "password123";
const VALID_OTP = "123456";

// In-memory accounts, keyed by lower-cased email. Sign-up and partner registration add to it.
const accounts = new Map();
const addAccount = ({ email, firstName, lastName, fullName, phoneNumber, roles, password }) => {
  const account = {
    id: `user-${accounts.size + 1}`,
    firstName: firstName ?? "",
    lastName: lastName ?? "",
    fullName: fullName || `${firstName ?? ""} ${lastName ?? ""}`.trim() || email,
    email,
    phoneNumber: phoneNumber ?? "",
    roles,
    isActive: true,
    createAt: new Date().toISOString(),
    password,
  };
  accounts.set(email.toLowerCase(), account);
  return account;
};
addAccount({
  email: "test@example.com",
  firstName: "Test",
  lastName: "User",
  phoneNumber: "07000000000",
  roles: "customer",
  password: TEST_PASSWORD,
});
addAccount({
  email: "partner@example.com",
  fullName: "Test Partner",
  phoneNumber: "07000000001",
  roles: "partner",
  password: TEST_PASSWORD,
});
addAccount({
  email: "admin@example.com",
  fullName: "JustVanIt Admin",
  phoneNumber: "07000000002",
  roles: "admin",
  password: TEST_PASSWORD,
});
const tokenFor = (account) => `mock-token:${account.email.toLowerCase()}`;
const accountFromRequest = (req) => {
  const auth = req.headers.authorization || "";
  return auth.startsWith("Bearer mock-token:")
    ? accounts.get(auth.slice("Bearer mock-token:".length))
    : undefined;
};
const publicProfile = ({ password, ...profile }) => profile;

const RESIDENCE_SCALES = [
  { id: "rs-1", name: "Studio Apartment" },
  { id: "rs-2", name: "1-Bedroom Apartment/Flat" },
  { id: "rs-3", name: "2-Bedroom Apartment/Flat" },
  { id: "rs-4", name: "3-Bedroom Apartment/Flat" },
  { id: "rs-5", name: "Terraced House" },
  { id: "rs-6", name: "Semi-Detached House" },
  { id: "rs-7", name: "Detached House" },
  { id: "rs-8", name: "Bungalow" },
];
const ELITE_SERVICES = [
  { id: "es-1", name: "Packing Service", description: "We pack your belongings" },
  { id: "es-2", name: "Unpacking Service", description: "We unpack at the destination" },
  { id: "es-3", name: "Furniture Assembly", description: "Disassembly and reassembly" },
  { id: "es-4", name: "Cleaning Service", description: "End-of-tenancy cleaning" },
];
const FLEET_CAPABILITIES = [
  { id: "fc-1", vehicleType: "Small Van" },
  { id: "fc-2", vehicleType: "Luton Van (Tail Lift)" },
  { id: "fc-3", vehicleType: "7.5 Tonne Truck" },
  { id: "fc-4", vehicleType: "Transit Van" },
  { id: "fc-5", vehicleType: "Articulated Lorry" },
];

const envelope = (isSuccess, message, data) =>
  JSON.stringify({ isSuccess, message, responseCode: isSuccess ? "OK" : "ERROR", data: data ?? null });

const paged = (data) =>
  JSON.stringify({
    isSuccess: true,
    message: "OK",
    responseCode: "OK",
    data,
    pageNumber: 1,
    pageSize: data.length,
    totalRecords: data.length,
    totalPages: 1,
    hasPrevious: false,
    hasNext: false,
  });

const readRaw = (req) =>
  new Promise((resolve) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => resolve(body));
  });

const parseJson = (raw) => {
  try {
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

const multipartValues = (raw) =>
  Object.fromEntries([...raw.matchAll(/name="([^"]+)"\r\n\r\n([^\r]*)\r\n/g)].map((m) => [m[1], m[2]]));

const multipartFields = (raw) =>
  [...raw.matchAll(/name="([^"]+)"(?:; filename="([^"]*)")?/g)].map((m) =>
    m[2] ? `${m[1]} (file: ${m[2]})` : m[1]
  );

const server = http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS");
  res.setHeader("Content-Type", "application/json");
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  const url = new URL(req.url, `http://localhost:${PORT}`);
  const route = `${req.method} ${url.pathname}`;
  const send = (status, body) => {
    res.writeHead(status);
    res.end(body);
  };
  const ok = (message, data) => send(200, envelope(true, message, data));
  const fail = (message) => send(400, envelope(false, message, null));

  const isMultipart = (req.headers["content-type"] || "").startsWith("multipart/");
  const raw = req.method === "GET" ? "" : await readRaw(req);
  const body = isMultipart ? {} : parseJson(raw);
  console.log(
    `${route}${url.search}`,
    isMultipart ? multipartFields(raw) : Object.keys(body).length ? body : ""
  );

  const lifespan = () => new Date(Date.now() + 10 * 60 * 1000).toISOString();

  switch (route) {
    case "POST /api/auth/sign-in": {
      const account = accounts.get(String(body.username ?? "").toLowerCase());
      return account && account.password === body.password
        ? ok("Signed in successfully", { authenticationToken: tokenFor(account) })
        : fail("Invalid username or password");
    }

    case "POST /api/auth/me": {
      const account = accountFromRequest(req);
      return account ? ok("OK", publicProfile(account)) : fail("Unauthorized");
    }

    case "POST /api/auth/user/sign-up":
    case "POST /api/auth/guest-user/sign-up-completion": {
      if (body.password !== body.confirmPassword) return fail("Passwords do not match");
      const account = addAccount({ ...body, roles: "customer" });
      return ok("Registered", {
        userId: account.id,
        fullName: account.fullName,
        email: account.email,
        lifespan: lifespan(),
      });
    }

    case "PUT /api/auth/user/verify-account":
      return body.otp === VALID_OTP ? ok("Account verified") : fail(`Invalid OTP (use ${VALID_OTP})`);

    case "PUT /api/auth/user/regenerate-otp":
      return ok("OTP regenerated", { lifespan: lifespan() });

    case "POST /api/auth/resend-verification-token":
      return ok("Verification token sent", "sent");

    case "POST /api/auth/init-password-reset":
      return ok("Password reset email sent");

    case "POST /api/auth/reset-password":
      return body.password && body.password === body.confirmPassword
        ? ok("Password reset successfully")
        : fail("Passwords do not match");

    case "GET /api/quote/residence-scales/all":
      return send(200, paged(RESIDENCE_SCALES));
    case "GET /api/quote/elite-services/all":
      return send(200, paged(ELITE_SERVICES));
    case "GET /api/partners/fleet-capabilities/all":
      return send(200, paged(FLEET_CAPABILITIES));

    case "POST /api/quote/user/request":
    case "POST /api/quote/guest-user/request":
      if (!body.route || !body.home || !body.addOns) return fail("Invalid quote request");
      return ok("Quote requested");

    case "POST /api/quote/user/media-evidence":
    case "POST /api/quote/guest-user/media-evidence":
      return ok("Media evidence uploaded");

    case "POST /api/partners/register": {
      // The real register endpoint takes no password, so the mock gives every registered partner
      // a default one (below) purely so the dashboard can be tested.
      const fields = multipartValues(raw);
      const email = fields["EmailAddress"];
      const companyName = fields["BusinessIdentity.CompanyName"];
      if (!email || !companyName) return fail("Email address and company name are required");
      if (accounts.has(email.toLowerCase())) return fail("A partner with this email already exists");
      addAccount({ email, fullName: companyName, roles: "partner", password: TEST_PASSWORD });
      console.log(`  -> partner account created: ${email} / ${TEST_PASSWORD}`);
      return ok("Partner registered", {
        businessId: "fa739f1d-c4ef-1fd8-854b-eaee7823bc73",
        companyName,
        fleetCapabilities: [],
        serviceAreaPostCodes: [],
      });
    }

    default:
      return send(404, envelope(false, `Not found: ${route}`, null));
  }
});

server.listen(PORT, () => {
  console.log(`Mock JustVanIt API running on http://localhost:${PORT}`);
  console.log(`Test login:  test@example.com / ${TEST_PASSWORD}`);
  console.log(`Partners registered through the form can log in with their business email / ${TEST_PASSWORD}`);
  console.log(`Verify OTP:  ${VALID_OTP}`);
});
