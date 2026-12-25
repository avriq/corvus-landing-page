<script setup lang="ts">
import { nextTick, reactive, ref } from 'vue'
import { CircleCheck, LockKeyhole } from 'lucide-vue-next'
import {
  complianceOptions,
  teamSizeOptions,
  windowOptions
} from '~/data/audit'

const defaults = () => ({
  name: '',
  email: '',
  company: '',
  teamSize: teamSizeOptions[2] ?? '',
  complianceTarget: complianceOptions[0] ?? '',
  window: windowOptions[0] ?? '',
  message: '',
  website: '',
  consent: false
})

const form = reactive(defaults())
const errors = reactive<Record<string, string>>({})
const sending = ref(false)
const formError = ref('')
const status = ref<'idle' | 'success'>('idle')
const successTitle = ref<HTMLElement | null>(null)

function clearErrors() {
  for (const key of Object.keys(errors)) delete errors[key]
  formError.value = ''
}

function resetForm() {
  Object.assign(form, defaults())
  clearErrors()
  sending.value = false
  status.value = 'idle'
}

function validate() {
  clearErrors()
  if (form.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Please enter a valid work email.'
  }
  if (form.company.trim().length < 2) errors.company = 'Please enter your company.'
  if (form.message.trim().length < 10) {
    errors.message = 'Tell us a little more about your environment.'
  }
  if (!form.consent) errors.consent = 'Please confirm we can contact you about this request.'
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
    await $fetch('/api/audit', {
      method: 'POST',
      body: {
        name: form.name.trim(),
        email: form.email.trim(),
        company: form.company.trim(),
        message: form.message.trim(),
        website: form.website,
        context: `Schedule audit — ${form.teamSize} · ${form.complianceTarget} · ${form.window}`
      }
    })
    status.value = 'success'
    await nextTick()
    successTitle.value?.focus()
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
  <article id="audit-form" class="audit-form">
    <div v-if="status === 'success'" class="audit-form__success" role="status">
      <span class="audit-form__success-icon" aria-hidden="true">
        <CircleCheck :size="26" :stroke-width="1.8" />
      </span>
      <p class="audit-form__meta">REQUEST RECEIVED</p>
      <h2 ref="successTitle" class="audit-form__title" tabindex="-1">
        We’ll be in touch within one business day.
      </h2>
      <p class="audit-form__intro">
        A security architect is reviewing your details and will send a calendar link to
        <strong>{{ form.email || 'your work email' }}</strong>.
      </p>
      <SplitButton
        label="Submit another request"
        tone="dark"
        size="md"
        icon="chevron"
        @click="resetForm"
      />
    </div>

    <template v-else>
      <header class="audit-form__header">
        <div class="audit-form__meta-row">
          <p class="audit-form__meta">AUDIT REQUEST</p>
          <p class="audit-form__step">STEP 01 / 01</p>
        </div>
        <h2 class="audit-form__title">Tell us where to look.</h2>
        <p class="audit-form__intro">
          A few details help us match the right architect — not a generic sales call.
        </p>
      </header>

      <form class="audit-form__form" novalidate @submit.prevent="submit">
        <div class="audit-form__fields">
          <div class="audit-form__row">
            <FieldText
              id="audit-name"
              v-model="form.name"
              label="Full name"
              name="name"
              autocomplete="name"
              placeholder="Jordan Lee"
              :error="errors.name"
            />
            <FieldText
              id="audit-email"
              v-model="form.email"
              label="Work email"
              type="email"
              name="email"
              autocomplete="email"
              placeholder="jordan@company.com"
              :error="errors.email"
            />
          </div>

          <div class="audit-form__row">
            <FieldText
              id="audit-company"
              v-model="form.company"
              label="Company"
              name="organization"
              autocomplete="organization"
              placeholder="Northstar Bank"
              :error="errors.company"
            />
            <FieldSelect
              id="audit-team-size"
              v-model="form.teamSize"
              label="Security team size"
              :options="teamSizeOptions"
            />
          </div>

          <div class="audit-form__row">
            <FieldSelect
              id="audit-compliance"
              v-model="form.complianceTarget"
              label="Compliance target"
              :options="complianceOptions"
            />
            <FieldSelect
              id="audit-window"
              v-model="form.window"
              label="Preferred window"
              :options="windowOptions"
            />
          </div>

          <FieldTextarea
            id="audit-message"
            v-model="form.message"
            label="What should we look at?"
            name="message"
            :rows="3"
            placeholder="Cloud accounts, identity providers, endpoints, compliance target…"
            :error="errors.message"
          />
        </div>

        <div class="audit-form__honeypot" aria-hidden="true">
          <label for="audit-website">Website</label>
          <input
            id="audit-website"
            v-model="form.website"
            type="text"
            name="website"
            tabindex="-1"
            autocomplete="off"
          />
        </div>

        <ControlCheckbox
          id="audit-consent"
          v-model="form.consent"
          label="I agree to be contacted about this request. Data stays with the Corvus team."
          name="consent"
          :error="errors.consent"
        />

        <p v-if="formError" class="audit-form__error" role="alert">{{ formError }}</p>

        <div class="audit-form__actions">
          <SplitButton
            :label="sending ? 'Sending request…' : 'Schedule audit'"
            tone="dark"
            size="lg"
            icon="diagonal"
            type="submit"
            :disabled="sending"
          />
          <p class="audit-form__hint">No commitment · NDA ready</p>
        </div>

        <p class="audit-form__privacy">
          <LockKeyhole :size="14" :stroke-width="1.8" aria-hidden="true" />
          Encrypted in transit · Shared only with your security team.
        </p>
      </form>
    </template>
  </article>
</template>

<style scoped>
.audit-form {
  display: flex;
  width: 100%;
  max-width: 580px;
  flex-direction: column;
  gap: 22px;
  padding: 36px;
  border-radius: var(--radius-2xl);
  background: var(--paper-50);
  box-shadow: 0 30px 90px rgba(0, 0, 0, 0.4);
  color: var(--ink-900);
  scroll-margin-top: 120px;
}

.audit-form__header {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.audit-form__meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.audit-form__meta,
.audit-form__step {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.07em;
}

.audit-form__meta {
  color: var(--accent-700);
}

.audit-form__step {
  color: var(--neutral-600);
}

.audit-form__title {
  color: var(--ink-900);
  font-size: 28px;
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 34px;
}

.audit-form__title:focus {
  outline: none;
}

.audit-form__intro {
  color: var(--neutral-600);
  font-size: 14px;
  line-height: 21px;
}

.audit-form__intro strong {
  color: var(--ink-900);
  font-weight: 500;
}

.audit-form__form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.audit-form__fields {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.audit-form__row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.audit-form__honeypot {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.audit-form__error {
  color: var(--accent-700);
  font-size: 12px;
  line-height: 18px;
}

.audit-form__actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.audit-form__hint {
  color: var(--neutral-600);
  font-size: 12px;
  line-height: 18px;
  text-align: right;
}

.audit-form__privacy {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--neutral-600);
  font-size: 12px;
  line-height: 18px;
}

.audit-form__privacy svg {
  flex: none;
  color: var(--neutral-500);
}

.audit-form__success {
  display: flex;
  min-height: 430px;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 18px;
}

.audit-form__success-icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 16px;
  background: rgba(123, 242, 168, 0.24);
  color: #146c43;
}

@media (max-width: 1180px) {
  .audit-form {
    margin-inline: auto;
  }
}

@media (max-width: 760px) {
  .audit-form {
    padding: 26px;
    border-radius: 24px;
  }

  .audit-form__row {
    grid-template-columns: 1fr;
  }

  .audit-form__actions {
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }

  .audit-form__hint {
    text-align: left;
  }
}

@media (max-width: 420px) {
  .audit-form {
    padding: 22px;
  }

  .audit-form__title {
    font-size: 25px;
    line-height: 31px;
  }
}
</style>
