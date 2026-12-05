export interface GoogleUserPayload {
  email: string;
  name: string;
  picture?: string | undefined;
}

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: {
            client_id: string;
            callback: (response: { credential: string }) => void;
          }) => void;
          prompt: () => void;
        };
      };
    };
  }
}

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const part = token.split(".")[1];
    if (!part) return null;
    const base64 = part.replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => `%${(`00${c.charCodeAt(0).toString(16)}`).slice(-2)}`)
        .join("")
    );
    return JSON.parse(json) as Record<string, unknown>;
  } catch {
    return null;
  }
}

export function loadGoogleGisScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve(false);
      return;
    }
    if (window.google?.accounts?.id) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });
}

export async function triggerGoogleSignIn(
  onSuccess: (user: GoogleUserPayload) => void,
  onFallbackDemo: () => void
) {
  const clientId = import.meta.env["VITE_GOOGLE_CLIENT_ID"] as string | undefined;

  if (!clientId || clientId.includes("xxxxxxxx")) {
    onFallbackDemo();
    return;
  }

  const loaded = await loadGoogleGisScript();
  if (!loaded || !window.google?.accounts?.id) {
    onFallbackDemo();
    return;
  }

  window.google.accounts.id.initialize({
    client_id: clientId,
    callback: (response) => {
      const payload = decodeJwtPayload(response.credential);
      if (payload && typeof payload["email"] === "string") {
        onSuccess({
          email: payload["email"],
          name:
            typeof payload["name"] === "string"
              ? payload["name"]
              : payload["email"].split("@")[0] ?? "Coffee Lover",
          picture:
            typeof payload["picture"] === "string" ? payload["picture"] : undefined,
        });
      }
    },
  });

  window.google.accounts.id.prompt();
}
