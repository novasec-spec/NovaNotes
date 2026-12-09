// Fallback for any route that doesn't exist (stale notification payloads,
// old deep links, etc.). Sends the user home instead of showing the
// "unmatched route" screen, which previously trapped users in a back-loop.
import { Redirect } from 'expo-router';

export default function NotFound() {
  return <Redirect href="/" />;
}
