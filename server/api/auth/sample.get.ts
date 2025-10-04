import defineOAuthSampleEventHandler from '~~/server/lib/oauth/sample'

export default defineOAuthSampleEventHandler({
  async onSuccess(event, { user, tokens }) {
    await setUserSession(event, {
      user,
      secure: { accessToken: tokens.accessToken },
      loggedInAt: Date.now(),
    })

    return sendRedirect(event, '/')
  },
})
