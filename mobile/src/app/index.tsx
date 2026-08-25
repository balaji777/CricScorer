import { Redirect } from 'expo-router';

/** No session/auth-state check exists yet — always land on Sign In. */
export default function Index() {
  return <Redirect href="/sign-in" />;
}
