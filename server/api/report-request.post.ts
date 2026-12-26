interface ReportRequestBody {
  email?: unknown
  company?: unknown
  report?: unknown
  website?: unknown
}

function asString(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

export default defineEventHandler(async (event) => {
  const body = await readBody<ReportRequestBody>(event).catch(() => null)

  if (!body) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid request body' })
  }

  // Honeypot: silently accept obvious bots without processing.
  if (asString(body.website)) {
    return { ok: true }
  }

  const email = asString(body.email)
  const company = asString(body.company)
  const report = asString(body.report)
  const errors: Record<string, string> = {}

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid work email.'
  }
  if (company.length < 2) errors.company = 'Please enter your company.'
  if (!report) errors.report = 'Please choose a report.'

  if (Object.keys(errors).length > 0) {
    throw createError({
      statusCode: 422,
      statusMessage: 'Validation failed',
      data: { errors }
    })
  }

  const payload = {
    email,
    company,
    report,
    source: 'corvus-trust-center-report',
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
        '[report-request] webhook delivery failed',
        error instanceof Error ? error.message : 'Unknown error'
      )
      throw createError({
        statusCode: 502,
        statusMessage: 'Unable to deliver your request right now. Please try again.'
      })
    }
  } else {
    console.info('[report-request] new request (no webhook configured)', {
      source: payload.source,
      submittedAt: payload.submittedAt,
      report
    })
  }

  return { ok: true, receivedAt: payload.submittedAt }
})
