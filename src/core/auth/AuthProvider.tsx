'use client';

import React, { useMemo } from 'react';
import { AuthProvider as OidcProvider } from "react-oidc-context";
import { UserManager, WebStorageStateStore } from "oidc-client-ts";
import { environment } from "../../environments/environment";
import { authLogout } from "./authLogout";

const oidcConfig = {
  authority: environment.idpIssuer,
  client_id: environment.clientId,
  client_secret: (environment as any).clientSecret || 'solve-web-secret',
  redirect_uri: (environment as any).RedirectUris || (environment as any).redirectUri,
  post_logout_redirect_uri: (environment as any).PostLogoutRedirectUris || (environment as any).postLogoutRedirectUri,
  response_type: "code",
  scope: "openid profile email offline_access",
  automaticSilentRenew: true,
  accessTokenExpiringNotificationTimeInSeconds: 120,
  silentRequestTimeoutInSeconds: 20000,
  loadUserInfo: true,
  monitorSession: true,
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const userManager = useMemo(() => {
    if (typeof window === "undefined") return undefined;

    const manager = new UserManager({
      ...oidcConfig,
      userStore: new WebStorageStateStore({ store: window.sessionStorage }),
    });

    // Handle token refresh/updates
    manager.events.addUserLoaded((user) => {
      console.log("[OIDC] User loaded/refreshed. New token expires in:", user.expires_in, "seconds");
      if (user.access_token) {
        sessionStorage.setItem('access_token', user.access_token);
      }
      if (user.refresh_token) {
        sessionStorage.setItem('refresh_token', user.refresh_token);
      }
    });

    manager.events.addSilentRenewError(async (error) => {
      console.error("[OIDC] Silent renew error:", error);
      // Before logging out, check if the automatic renewal already succeeded
      // (race condition: two simultaneous refresh attempts — first wins, second errors)
      const user = await manager.getUser();
      if (user && !user.expired) {
        console.log("[OIDC] Silent renew error ignored — session is still valid.");
        return;
      }
      console.warn("[OIDC] Session is unrecoverable. Logging out.");
      authLogout();
    });

    manager.events.addAccessTokenExpiring(() => {
      console.log("[OIDC] Access token is expiring soon... Refresh should trigger now.");
    });

    manager.events.addAccessTokenExpired(() => {
      console.warn("[OIDC] Access token has expired. Logging out.");
      authLogout();
    });

    return manager;
  }, []);

const onSigninCallback = async (user: any | void) => {
    console.log("[OIDC] Signin callback user object:", user);
    try {
      // Fetch full user profile from backend
      const response = await fetch(`${environment.apiUri}/api/User/GetUserById`, {
        headers: { Authorization: `Bearer ${user?.access_token}` },
      });
      if (response.ok) {
        const profile = await response.json();
        sessionStorage.setItem('user_profile', JSON.stringify(profile));
      }
    } catch (err) {
      console.error("Failed to fetch user profile during signin:", err);
    }

    // Store initial access token
    if (user?.access_token) {
      sessionStorage.setItem('access_token', user.access_token);
    }
    if (user?.refresh_token) {
      sessionStorage.setItem('refresh_token', user.refresh_token);
    }

    // Redirect to dashboard
    window.location.href = '/dashboard';
  };

  return (
    <OidcProvider 
      userManager={userManager} 
      onSigninCallback={onSigninCallback}
    >
      {children}
    </OidcProvider>
  );
}
