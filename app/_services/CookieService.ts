// yanked from https://github.com/authts/oidc-client-ts/issues/1760
// have yet to try this

import Cookies from "universal-cookie";

export class CookieService {
  private _cookies;
  constructor(cookieHeader: string) {
    this._cookies = new Cookies(cookieHeader);
  }
  getItem(key: string): string | null {
    return this._cookies.get(encodeURIComponent(key), { doNotParse: true });
  }

  setItem(key: string, value: string): void {
    return this._cookies.set(encodeURIComponent(key), value, { maxAge: 1000 });
  }

  removeItem(key: string): void {
    return this._cookies.remove(encodeURIComponent(key));
  }

  clear(): void {
    const all = this._cookies.getAll();
    for (const key in all) {
      this._cookies.remove(key);
    }
  }

  key(index: number): string | null {
    const keys = Object.keys(this._cookies.getAll());
    return keys[index] || null;
  }

  get length(): number {
    return Object.keys(this._cookies.getAll()).length;
  }
}
