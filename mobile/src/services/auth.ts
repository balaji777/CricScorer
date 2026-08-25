/**
 * Auth is not wired to a backend yet (Supabase, per the delivery plan).
 * These calls simulate network latency so the UI's loading state is real,
 * then reject with a clearly-labeled error rather than faking success or
 * a fake "wrong password" — swap the bodies for real Supabase calls once
 * a project is provisioned.
 */

export class AuthNotConfiguredError extends Error {}

const SIMULATED_LATENCY_MS = 350;

function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

export type SignInCredentials = {
  email: string;
  password: string;
};

export async function signInWithPassword(_credentials: SignInCredentials): Promise<void> {
  await wait(SIMULATED_LATENCY_MS);
  throw new AuthNotConfiguredError("Sign-in isn't connected to a backend yet.");
}

export type SignUpDetails = {
  fullName: string;
  nickname: string;
  email: string;
  password: string;
};

export async function signUp(_details: SignUpDetails): Promise<void> {
  await wait(SIMULATED_LATENCY_MS);
  throw new AuthNotConfiguredError("Account creation isn't connected to a backend yet.");
}

export async function signInWithGoogle(): Promise<void> {
  await wait(SIMULATED_LATENCY_MS);
  throw new AuthNotConfiguredError("Google sign-in isn't connected yet.");
}

export async function signInWithApple(): Promise<void> {
  await wait(SIMULATED_LATENCY_MS);
  throw new AuthNotConfiguredError("Apple sign-in isn't connected yet.");
}
