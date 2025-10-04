import type { H3Event } from 'h3'
import { FetchError } from 'ofetch'
import { getConfig } from './get-config'
import type { RequestResult } from './request-result'

interface RequestUserInfoResponse {
  sub: string
  name: string
  email: string
}

export async function requestUserInfo(
  event: H3Event,
  accessToken: string
): Promise<RequestResult<RequestUserInfoResponse>> {
  const config = getConfig(event)
  const url = config.userURL
  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${accessToken}`,
  }
  try {
    const res = await $fetch<RequestUserInfoResponse>(url, {
      method: 'GET',
      headers,
    })
    return { data: res }
  } catch (error) {
    if (error instanceof FetchError && error.status === 401) {
      return { error: { statusCode: 401, message: 'Failed to get user info, unauthorized' } }
    }
    return { error: { message: 'Failed to get user info, unknown error' } }
  }
}
