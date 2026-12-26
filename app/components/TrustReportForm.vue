<script setup lang="ts">
import { reactive, ref } from 'vue'
import { CircleCheck, LockKeyhole } from 'lucide-vue-next'
import { trustReportOptions } from '~/data/trust'

const props = withDefaults(
  defineProps<{
    options?: string[]
  }>(),
  { options: () => trustReportOptions }
)

const form = reactive({
  email: '',
  company: '',
  report: props.options[0] ?? '',
  website: ''
})
const errors = reactive<Record<string, string>>({})
const sending = ref(false)
const formError = ref('')
const status = ref<'idle' | 'success'>('idle')

function clearErrors() {
  for (const key of Object.keys(errors)) delete errors[key]
  formError.value = ''
}

function resetForm() {
  form.email = ''
  form.company = ''
  form.report = props.options[0] ?? ''
  form.website = ''
  clearErrors()
  sending.value = false
  status.value = 'idle'
}

function validate() {
  clearErrors()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Please enter a valid work email.'
  }
  if (form.company.trim().length < 2) errors.company = 'Please enter your company.'
  if (!form.report) errors.report = 'Please choose a report.'
  if (Object.keys(errors).length > 0) {
    formError.value = 'Please fix the highlighted fields.'
    return false
  }
  return true
}

async function submit() {
  if (sending.value || !validate()) return

  sending.value = true
  try {
    await $fetch('/api/report-request', {
      method: 'POST',
      body: {
        email: form.email.trim(),
        company: form.company.trim(),
        report: form.report,
        website: form.website
      }
    })
    status.value = 'success'
  } catch (error) {
    const failure = error as {
      data?: { statusMessage?: string; data?: { errors?: Record<string, string> } }
    }
    const fieldErrors = failure.data?.data?.errors
    if (fieldErrors) Object.assign(errors, fieldErrors)
    formError.value = failure.data?.statusMessage || 'Something went wrong. Please try again.'
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <div class="trust-report__card">
    <div v-if="status === 'success'" class="trust-report__success" role="status">
      <span class="trust-report__success-icon" aria-hidden="true">
        <CircleCheck :size="26" :stroke-width="1.8" />
      </span>
      <p class="trust-report__kicker">REQUEST RECEIVED</p>
      <h3>Your report pack is on its way.</h3>
      <p>
        We’ll reply from a Corvus security address within two business days, with the right
        documents and an NDA if you need one.
      </p>
      <SplitButton
        label="Request another pack"
        tone="dark"
        size="md"
        icon="chevron"
        @click="resetForm"
      />
    </div>

    <template v-else>
      <div class="trust-report__meta">
        <span class="trust-report__kicker">DOCUMENT REQUEST</span>
        <span>STEP 01 / 01</span>
      </div>
      <h3>Send my report pack.</h3>
      <p class="trust-report__intro">
        We’ll reply from a Corvus security address. NDA first if you need one.
      </p>

      <form class="trust-report__form" novalidate @submit.prevent="submit">
        <FieldText
          id="trust-work-email"
          v-model="form.email"
          label="Work email"
          type="email"
          name="email"
          autocomplete="email"
          placeholder="jordan@company.com"
          :error="errors.email"
        />
        <FieldText
          id="trust-company"
          v-model="form.company"
          label="Company"
          name="organization"
          autocomplete="organization"
          placeholder="Northstar Bank"
          :error="errors.company"
        />
        <FieldSelect
          id="trust-report-select"
          v-model="form.report"
          label="Report"
          :options="options"
          :error="errors.report"
        />

        <div class="trust-report__honeypot" aria-hidden="true">
          <label for="trust-website">Website</label>
          <input
            id="trust-website"
            v-model="form.website"
            type="text"
            name="website"
            tabindex="-1"
            autocomplete="off"
          />
        </div>

        <p v-if="formError" class="trust-report__error" role="alert">{{ formError }}</p>

        <div class="trust-report__actions">
          <SplitButton
            :label="sending ? 'Sending…' : 'Request report'"
            tone="dark"
            size="md"
            icon="diagonal"
            type="submit"
            :disabled="sending"
          />
          <p>NDA first · No sales follow-up</p>
        </div>
      </form>

      <p class="trust-report__privacy">
        <LockKeyhole :size="14" :stroke-width="1.8" aria-hidden="true" />
        Encrypted in transit · Shared only under NDA.
      </p>
    </template>
  </div>
</template>

<style scoped>
.trust-report__card {
  display: flex;
  width: 100%;
  max-width: 460px;
  flex-direction: column;
  gap: 14px;
  padding: 28px;
  border-radius: var(--radius-2xl);
  background: var(--paper-50);
  box-shadow: 0 30px 90px rgba(0, 0, 0, 0.4);
  color: var(--ink-900);
}

.trust-report__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.07em;
  color: var(--neutral-600);
}

.trust-report__kicker {
  color: var(--accent-700);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.07em;
}

.trust-report__card h3 {
  color: var(--ink-900);
  font-size: 24px;
  font-weight: 500;
  letter-spacing: -0.025em;
  line-height: 30px;
}

.trust-report__intro {
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 20px;
}

.trust-report__form {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 2px;
}

.trust-report__honeypot {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.trust-report__error {
  color: var(--accent-700);
  font-size: 12px;
  line-height: 18px;
}

.trust-report__actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 2px;
}

.trust-report__actions p {
  color: var(--neutral-600);
  font-size: 11px;
  line-height: 16px;
  text-align: right;
}

.trust-report__privacy {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--neutral-600);
  font-size: 12px;
  line-height: 18px;
}

.trust-report__privacy svg {
  flex: none;
  color: var(--neutral-500);
}

.trust-report__success {
  display: flex;
  min-height: 400px;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 16px;
}

.trust-report__success-icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 16px;
  background: rgba(123, 242, 168, 0.24);
  color: #146c43;
}

.trust-report__success p:not(.trust-report__kicker) {
  color: var(--neutral-600);
  font-size: 14px;
  line-height: 21px;
}

@media (max-width: 760px) {
  .trust-report__card {
    padding: 22px;
    border-radius: 24px;
  }

  .trust-report__actions {
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }

  .trust-report__actions p {
    text-align: left;
  }
}
</style>
