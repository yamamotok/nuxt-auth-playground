declare module '#auth-utils' {
  interface User {
    name: string
  }
  interface SecureSessionData {
    accessToken: string
  }
}

export {}
