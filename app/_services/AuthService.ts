import { User, UserManager, WebStorageStateStore } from "oidc-client-ts";

const client_ID = process.env.NEXT_PUBLIC_CLIENT_ID;
const client_secret = process.env.NEXT_PUBLIC_CLIENT_SECRET;

export class AuthService {
  private static instance: AuthService | null = null;
  userManager: UserManager;

  constructor() {
    if (typeof window === "undefined") {
      throw new Error("AuthService can only be instantiated in the browser");
    }
    if (!client_ID || !client_secret) {
      console.log(client_ID);
      throw new Error("Missing env vars");
    }
    const oidcConfig = {
      authority: "https://accounts.google.com",
      client_id: client_ID,
      redirect_uri: "http://localhost:3000/auth/callback",
      response_type: "code",
      scope: "openid profile",
      userStore: new WebStorageStateStore({ store: window.localStorage }),
      client_secret: client_secret,
    };
    this.userManager = new UserManager(oidcConfig);
  }

  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  getUser(): Promise<User | null> {
    return this.userManager.getUser();
  }

  login(): Promise<void> {
    return this.userManager.signinRedirect();
  }

  renewToken(): Promise<User | null> {
    return this.userManager.signinSilent();
  }

  signOut(): Promise<void> {
    return this.userManager.removeUser();
  }

  callback(): Promise<User | undefined> {
    return this.userManager.signinCallback();
  }

  clearState(): Promise<void> {
    return this.userManager.clearStaleState();
  }
}
