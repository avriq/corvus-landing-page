interface AuditPayload {
  name?: unknown
  email?: unknown
  company?: unknown
  message?: unknown
  context?: unknown
  website?: unknown
}

function asString(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

export default defineEventHandler(async (event) => {
  const body = await readBody<AuditPayload>(event).catch(() => null)

  if (!body) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid request body' })
  }

  // Honeypot: silently accept obvious bots without processing.
  if (asString(body.website)) {
    return { ok: true }
  }

  const name = asString(body.name)
  const email = asString(body.email)
  const company = asString(body.company)
  const message = asString(body.message)
  const context = asString(body.context)

  const errors: Record<string, string> = {}

  if (name.length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid work email.'
  }
  if (company.length < 2) errors.company = 'Please enter your company.'
  if (message.length < 10) {
    errors.message = 'Tell us a little more about your environment.'
  }

  if (Object.keys(errors).length > 0) {
    throw createError({
      statusCode: 422,
      statusMessage: 'Validation failed',
      data: { errors }
    })
  }

  const payload = {
    name,
    email,
    company,
    context,
    message,
    source: 'corvus-landing',
    submittedAt: new Date().toISOString()
  }

  const config = useRuntimeConfig(event)

  // Backend integration point: set NUXT_AUDIT_WEBHOOK_URL (and optional
  // NUXT_AUDIT_WEBHOOK_SECRET) to forward requests to a CRM, ticketing
  // system, or email provider. Secrets stay server-side.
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
        '[audit] webhook delivery failed',
        error instanceof Error ? error.message : 'Unknown error'
      )
      throw createError({
        statusCode: 502,
        statusMessage: 'Unable to deliver your request right now. Please try again.'
      })
    }
  } else {
    console.info('[audit] new request (no webhook configured)', {
      source: payload.source,
      submittedAt: payload.submittedAt,
      hasContext: Boolean(context)
    })
  }

  return {
    ok: true,
    receivedAt: payload.submittedAt
  }
})
