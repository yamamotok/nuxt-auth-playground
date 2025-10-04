import type { H3Event } from 'h3'
import { FetchError } from 'ofetch'
import { getConfig } from './get-config'
import type { RequestResult } from './request-result'

interface RequestAccessTokenBody {
  grant_type: 'authorization_code'
  code: string
  redirect_uri: string
  client_id: string
  client_secret?: string
  [key: string]: string | undefined
}

interface RequestAccessTokenResponse {
  access_token: string
  token_type: string
  expires_in: number
  refresh_token?: string
  scope?: string
}

export async function requestAccessToken(
  event: H3Event,
  code: string
): Promise<RequestResult<RequestAccessTokenResponse>> {
  const config = getConfig(event)
  const url = config.tokenURL
  const headers = {
    'Content-Type': 'application/x-www-form-urlencoded',
  }
  const body = new URLSearchParams({
    grant_type: 'authorization_code',
    client_id: config.clientId,
    client_secret: config.clientSecret,
    redirect_uri: config.redirectURL,
    code,
  } satisfies RequestAccessTokenBody).toString()

  try {
    const res = await $fetch<RequestAccessTokenResponse>(url, {
      method: 'POST',
      headers,
      body,
    })
    return { data: res }
  } catch (error) {
    if (error instanceof FetchError && error.status === 401) {
      return { error: { statusCode: 401, message: 'Failed to get access token, unauthorized' } }
    }
    return { error: { message: 'Failed to get access token, unknown error' } }
  }
}
