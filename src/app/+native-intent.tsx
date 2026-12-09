// Rewrites incoming deep links (home-screen shortcuts, quick-settings tile,
// notification URLs) before expo-router tries to match them, so unknown paths
// never land on the "unmatched route" screen.
// https://docs.expo.dev/versions/v54.0.0/sdk/router/  (native intent)

const ALIASES: Record<string, string> = {
  'quick-note': '/notes',
  'new-note': '/notes',
  record: '/notes',
  home: '/',
};

export function redirectSystemPath({ path }: { path: string; initial: boolean }): string {
  try {
    // Plain string parsing: RN's URL implementation lacks host/pathname getters.
    const withoutScheme = path.replace(/^[a-z][a-z0-9+.-]*:\/\//i, '');
    const first = withoutScheme.replace(/^\/+/, '').split(/[/?#]/)[0] || '';
    const alias = ALIASES[first];
    if (alias) return alias;
    return path;
  } catch {
    return '/';
  }
}
