import { useMutation, useQuery } from "@tanstack/react-query";
import { queryClient } from "@/lib/query-client";

export interface AuthSession {
  accessToken: string | null;
  refreshToken: string | null;
  user: {
    id: string;
    email: string;
    name?: string;
  } | null;
}

export interface LoginWithJwtInput {
  username: string;
  password: string;
}

export interface RegisterCustomerInput {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  sellerType?: SellerType;
}

export const authSessionPlaceholder: AuthSession = {
  accessToken: null,
  refreshToken: null,
  user: null,
};

export const authSessionQueryKey = ["auth", "session"] as const;
export type SellerType = "BUYER" | "VENDOR" | "ADMIN";

const AUTH_SESSION_STORAGE_KEY = "mastermindcms-auth-session";
const MASTERMINDCMS_BEAN_ENDPOINT =
  import.meta.env.VITE_MASTERMINDCMS_BEAN_ENDPOINT ??
  "https://demo.mastermindcms.com/api/v1/bean/request";
const MASTERMINDCMS_TOKEN_ENDPOINT =
  import.meta.env.VITE_MASTERMINDCMS_TOKEN_ENDPOINT ??
  "https://demo.mastermindcms.com/api/v1/auth/token";
const MASTERMINDCMS_LOGOUT_ENDPOINT =
  import.meta.env.VITE_MASTERMINDCMS_LOGOUT_ENDPOINT ??
  "https://demo.mastermindcms.com/api/v1/logout";
const MASTERMINDCMS_VALIDATE_TOKEN_ENDPOINT =
  import.meta.env.VITE_MASTERMINDCMS_VALIDATE_TOKEN_ENDPOINT ??
  "https://demo.mastermindcms.com/api/v1/auth/validate-token";

interface MastermindCmsErrorPayload {
  message?: string;
  error?: string;
}

interface MastermindCmsTokenResponse {
  accessToken?: string;
  refreshToken?: string | null;
  token?: string;
  jwt?: string;
}

interface MastermindCmsValidateTokenResponse {
  result?: boolean;
  token?: string;
  expires?: number;
  error?: string;
}

const MASTERMINDCMS_REQUEST_HEADERS = {
  "Content-Type": "application/json",
  "Site-Context": "site",
  "Lang-Context": "ru",
} as const;

function buildCompanyName(firstName: string, lastName: string, email: string) {
  return `${firstName} ${lastName} (${email})`.trim();
}

async function parseResponse(response: Response) {
  const responseText = await response.text();

  if (!responseText) {
    return null;
  }

  try {
    return JSON.parse(responseText) as unknown;
  } catch {
    return responseText;
  }
}

function getErrorMessage(payload: unknown) {
  if (typeof payload === "string" && payload.trim()) {
    return payload;
  }

  if (payload && typeof payload === "object") {
    const errorPayload = payload as MastermindCmsErrorPayload;

    if (errorPayload.message) {
      return errorPayload.message;
    }

    if (errorPayload.error) {
      return errorPayload.error;
    }
  }

  return "Request failed.";
}

function getAccessToken(payload: MastermindCmsTokenResponse) {
  return payload.accessToken ?? payload.token ?? payload.jwt ?? null;
}

function readStoredAuthSession() {
  if (typeof window === "undefined") {
    return authSessionPlaceholder;
  }

  const storedValue = localStorage.getItem(AUTH_SESSION_STORAGE_KEY);

  if (!storedValue) {
    return authSessionPlaceholder;
  }

  try {
    return JSON.parse(storedValue) as AuthSession;
  } catch {
    return authSessionPlaceholder;
  }
}

function syncAuthSession(session: AuthSession) {
  if (typeof window !== "undefined") {
    localStorage.setItem(AUTH_SESSION_STORAGE_KEY, JSON.stringify(session));
  }

  queryClient.setQueryData(authSessionQueryKey, session);
}

export function getAuthSession() {
  return (
    queryClient.getQueryData<AuthSession>(authSessionQueryKey) ?? authSessionPlaceholder
  );
}

export function clearAuthSession() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(AUTH_SESSION_STORAGE_KEY);
  }

  queryClient.setQueryData(authSessionQueryKey, authSessionPlaceholder);
}

export function useAuthSession() {
  const sessionQuery = useQuery({
    queryKey: authSessionQueryKey,
    queryFn: async () => readStoredAuthSession(),
    initialData: getAuthSession(),
    staleTime: Number.POSITIVE_INFINITY,
    gcTime: Number.POSITIVE_INFINITY,
  });

  return sessionQuery.data ?? authSessionPlaceholder;
}

export async function validateToken(token: string, username: string) {
  const response = await fetch(MASTERMINDCMS_VALIDATE_TOKEN_ENDPOINT, {
    method: "POST",
    headers: MASTERMINDCMS_REQUEST_HEADERS,
    body: JSON.stringify({
      token,
      username,
    }),
  });

  const payload = await parseResponse(response);

  if (!response.ok) {
    throw new Error(getErrorMessage(payload));
  }

  if (!payload || typeof payload !== "object") {
    throw new Error("Unexpected token validation response.");
  }

  const validationPayload = payload as MastermindCmsValidateTokenResponse;

  if (!validationPayload.result) {
    throw new Error(validationPayload.error ?? "Token validation failed.");
  }

  return validationPayload;
}

export async function validateStoredAuthSession() {
  const session = getAuthSession();

  if (!session.accessToken || !session.user?.email) {
    clearAuthSession();
    return null;
  }

  try {
    const validationResult = await validateToken(session.accessToken, session.user.email);
    const nextSession: AuthSession = {
      ...session,
      accessToken: validationResult.token ?? session.accessToken,
    };

    syncAuthSession(nextSession);

    return nextSession;
  } catch {
    clearAuthSession();
    return null;
  }
}

export async function logoutWithJwt() {
  const response = await fetch(MASTERMINDCMS_LOGOUT_ENDPOINT, {
    method: "POST",
    headers: MASTERMINDCMS_REQUEST_HEADERS,
    body: JSON.stringify({
      role: "user",
    }),
  });

  const payload = await parseResponse(response);

  clearAuthSession();

  if (!response.ok) {
    throw new Error(getErrorMessage(payload));
  }

  return payload;
}

export function useLogoutMutation() {
  return useMutation({
    mutationFn: logoutWithJwt,
  });
}

export async function loginWithJwt({ username, password }: LoginWithJwtInput) {
  const response = await fetch(MASTERMINDCMS_TOKEN_ENDPOINT, {
    method: "POST",
    headers: MASTERMINDCMS_REQUEST_HEADERS,
    body: JSON.stringify({
      username,
      password,
    }),
  });

  const payload = await parseResponse(response);

  if (!response.ok) {
    throw new Error(getErrorMessage(payload));
  }

  if (!payload || typeof payload !== "object") {
    throw new Error("Unexpected login response.");
  }

  const tokenPayload = payload as MastermindCmsTokenResponse;
  const accessToken = getAccessToken(tokenPayload);

  if (!accessToken) {
    throw new Error("Token was not returned by the auth service.");
  }

  const session: AuthSession = {
    accessToken,
    refreshToken: tokenPayload.refreshToken ?? null,
    user: {
      id: username,
      email: username,
    },
  };

  syncAuthSession(session);

  return session;
}

export function useLoginMutation() {
  return useMutation({
    mutationFn: loginWithJwt,
  });
}

export async function isEmailTaken(email: string) {
  const response = await fetch(MASTERMINDCMS_BEAN_ENDPOINT, {
    method: "POST",
    headers: MASTERMINDCMS_REQUEST_HEADERS,
    body: JSON.stringify({
      beanId: "sellerRegistrationServiceImpl",
      scope: "PROTOTYPE",
      functionName: "isEmailTaken",
      args: [
        {
          "0": email,
        },
      ],
    }),
  });

  const payload = await parseResponse(response);

  if (!response.ok) {
    throw new Error(getErrorMessage(payload));
  }

  if (typeof payload === "boolean") {
    return payload;
  }

  if (payload && typeof payload === "object" && "result" in payload) {
    const result = (payload as { result?: unknown }).result;

    if (typeof result === "boolean") {
      return result;
    }
  }

  throw new Error("Unexpected email check response.");
}

export async function registerWithJwt({
  firstName,
  lastName,
  email,
  password,
  sellerType = "BUYER",
}: RegisterCustomerInput) {
  const response = await fetch(MASTERMINDCMS_BEAN_ENDPOINT, {
    method: "POST",
    headers: MASTERMINDCMS_REQUEST_HEADERS,
    body: JSON.stringify({
      beanId: "customerServiceImpl",
      scope: "PROTOTYPE",
      functionName: "registerCustomerFull",
      args: [
        {
          "0": {
            sellerType,
            companyName: buildCompanyName(firstName, lastName, email),
            profiles: [
              {
                firstName,
                lastName,
                emailAddress: email,
                user: {
                  username: email,
                  password,
                },
              },
            ],
          },
        },
      ],
    }),
  });

  const payload = await parseResponse(response);

  if (!response.ok) {
    throw new Error(getErrorMessage(payload));
  }

  return payload;
}

async function registerCustomerFlow(input: RegisterCustomerInput) {
  const emailTaken = await isEmailTaken(input.email);

  if (emailTaken) {
    throw new Error("This email is already registered.");
  }

  return registerWithJwt(input);
}

export function useRegisterMutation() {
  return useMutation({
    mutationFn: registerCustomerFlow,
  });
}

if (typeof window !== "undefined") {
  queryClient.setQueryData(authSessionQueryKey, readStoredAuthSession());

  window.addEventListener("storage", (event) => {
    if (event.key === AUTH_SESSION_STORAGE_KEY) {
      queryClient.setQueryData(authSessionQueryKey, readStoredAuthSession());
    }
  });
}
