export type RequestResult<T> =
  | { error: { statusCode?: number; message: string }; data?: never }
  | { error?: never; data: T }
