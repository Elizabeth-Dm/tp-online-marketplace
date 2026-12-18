const DEFAULT_STORAGE = localStorage

export const TokenManager = {
  setApiToken(token: string) {
    DEFAULT_STORAGE.setItem("accessToken", token)
  },

  getApiToken() {
    return DEFAULT_STORAGE.getItem("accessToken") || undefined
  },

  clearApiToken() {
    DEFAULT_STORAGE.removeItem("accessToken")
  },
}
