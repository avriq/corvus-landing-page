export default defineEventHandler(async (event) => {
  const body = await readBody<{ email?: unknown; website?: unknown }>(event).catch(() => null)

  if (!body) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid request body' })
  }

  if (typeof body.website === 'string' && body.website.trim()) {
    return { ok: true }
  }

  const email = typeof body.email === 'string' ? body.email.trim() : ''
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw createError({
      statusCode: 422,
      statusMessage: 'Validation failed',
      data: { errors: { email: 'Please enter a valid work email.' } }
    })
  }

  const payload = {
    email,
    source: 'corvus-brief',
    submittedAt: new Date().toISOString()
  }

  const config = useRuntimeConfig(event)

  if (config.auditWebhookUrl) {
    try {
      await $fetch(config.auditWebhookUrl, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          ...(config.auditWebhookSecret
            ? { authorization: `Bearer ${config.auditWebhookSecret}` }
            : {})
        },
        body: payload
      })
    } catch (error) {
      console.error(
        '[subscribe] webhook delivery failed',
        error instanceof Error ? error.message : 'Unknown error'
      )
      throw createError({
        statusCode: 502,
        statusMessage: 'Unable to subscribe right now. Please try again.'
      })
    }
  } else {
    console.info('[subscribe] new subscriber (no webhook configured)', {
      source: payload.source,
      submittedAt: payload.submittedAt
    })
  }

  return { ok: true, receivedAt: payload.submittedAt }
})
