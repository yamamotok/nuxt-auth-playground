import type { H3Event } from 'h3'
import { z } from 'zod'

const ConfigSchema = z.object({
  clientId: z.string().min(1, 'clientId is required'),
  clientSecret: z.string().min(1, 'clientSecret is required'),
  authorizationURL: z.url('authorizationUrl must be a valid URL'),
  tokenURL: z.url('tokenUrl must be a valid URL'),
  userURL: z.url('userUrl must be a valid URL'),
  redirectURL: z.string().min(1, 'redirectUrl is required'),
})

/**
 * Retrieve the required configuration from runtime config
 *
 * @throws Error if the configuration is invalid
 */
export function getConfig(event: H3Event) {
  const configParsed = ConfigSchema.safeParse(useRuntimeConfig(event).oauth?.sample)
  if (!configParsed.success) {
    throw new Error(z.prettifyError(configParsed.error))
  }
  return configParsed.data
}
