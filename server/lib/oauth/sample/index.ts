import type { H3Event } from 'h3'
import { eventHandler, getQuery, sendRedirect } from 'h3'
import { withQuery } from 'ufo'
import type { OAuthConfig } from '#auth-utils'
import { getConfig } from './get-config'
import { generateState } from './generate-state'
import { verifyState } from './verify-state'
import { requestAccessToken } from './request-access-token'
import { requestUserInfo } from './request-user-info'

type Result = {
  user: { name: string }
  tokens: { accessToken: string }
}

export default function defineOAuthSampleEventHandler({
  onSuccess,
  onError,
}: OAuthConfig<never, Result>) {
  return eventHandler(async (event: H3Event) => {
    const config = getConfig(event)

    // Parse query string
    const query = getQuery<{ code?: string; error?: string; state?: string }>(event)

    // Error case: when the user is redirected back from the provider with an error
    if (query.error) {
      const error = createError({
        statusCode: 401,
        message: `Login failed: ${query.error || 'Unknown error'}`,
        data: query,
      })
      if (!onError) {
        throw error
      }
      return onError(event, error)
    }

    // Redirect case: the user is required to log in
    if (!query.code) {
      const scope = ['openid', 'offline_access']
      const state = await generateState(event)
      return sendRedirect(
        event,
        withQuery(config.authorizationURL as string, {
          client_id: config.clientId,
          redirect_uri: config.redirectURL,
          scope: scope.join(' '),
          state,
        })
      )
    }

    // Success case: when the user is redirected back from the provider after successful login
    // (1) Verify the state parameter
    if (!(await verifyState(event, String(query.state)))) {
      const error = createError({
        statusCode: 500,
        message: 'State mismatch',
      })
      if (!onError) {
        throw error
      }
      return onError(event, error)
    }

    // (2) Request access token with the code
    const tokenResult = await requestAccessToken(event, query.code)
    if (tokenResult.error) {
      let error
      if (tokenResult.error.statusCode === 401) {
        error = createError({
          statusCode: 401,
          message: 'Failed to get access token',
        })
      } else {
        error = createError({
          statusCode: 500,
          message: 'Failed to get access token, unknown error',
        })
      }
      if (!onError) {
        throw error
      }
      return onError(event, error)
    }
    const tokens = {
      accessToken: tokenResult.data.access_token,
    }

    // (3) Request user info using the access token
    const userResult = await requestUserInfo(event, tokens.accessToken)
    if (userResult.error) {
      let error
      if (userResult.error.statusCode === 401) {
        error = createError({
          statusCode: 401,
          message: 'Failed to get user info',
        })
      } else {
        error = createError({
          statusCode: 500,
          message: 'Failed to get user info, unknown error',
        })
      }
      if (!onError) {
        throw error
      }
      return onError(event, error)
    }
    const user = {
      name: userResult.data.name,
    }

    return onSuccess(event, {
      tokens,
      user,
    })
  })
}
