<script setup lang="ts">
import { nextTick, reactive, ref } from 'vue'
import { ChevronDown, CircleCheck, LockKeyhole } from 'lucide-vue-next'
import {
  complianceOptions,
  teamSizeOptions,
  windowOptions
} from '~/data/audit'

const defaults = () => ({
  name: '',
  email: '',
  company: '',
  teamSize: teamSizeOptions[2],
  complianceTarget: complianceOptions[0],
  window: windowOptions[0],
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
  if (form.name.length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid work email.'
  }
  if (form.company.length < 2) errors.company = 'Please enter your company.'
  if (form.message.length < 10) {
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
        name: form.name,
        email: form.email,
        company: form.company,
        message: form.message,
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
            <label class="audit-field" :class="{ 'has-error': errors.name }" for="audit-name">
              <span class="audit-field__label">Full name</span>
              <input
                id="audit-name"
                v-model.trim="form.name"
                class="audit-field__control"
                type="text"
                name="name"
                autocomplete="name"
                placeholder="Jordan Lee"
                :aria-invalid="Boolean(errors.name)"
              />
              <span v-if="errors.name" class="audit-field__error" role="alert">{{ errors.name }}</span>
            </label>

            <label class="audit-field" :class="{ 'has-error': errors.email }" for="audit-email">
              <span class="audit-field__label">Work email</span>
              <input
                id="audit-email"
                v-model.trim="form.email"
                class="audit-field__control"
                type="email"
                name="email"
                autocomplete="email"
                placeholder="jordan@company.com"
                :aria-invalid="Boolean(errors.email)"
              />
              <span v-if="errors.email" class="audit-field__error" role="alert">{{ errors.email }}</span>
            </label>
          </div>

          <div class="audit-form__row">
            <label class="audit-field" :class="{ 'has-error': errors.company }" for="audit-company">
              <span class="audit-field__label">Company</span>
              <input
                id="audit-company"
                v-model.trim="form.company"
                class="audit-field__control"
                type="text"
                name="organization"
                autocomplete="organization"
                placeholder="Northstar Bank"
                :aria-invalid="Boolean(errors.company)"
              />
              <span v-if="errors.company" class="audit-field__error" role="alert">
                {{ errors.company }}
              </span>
            </label>

            <label class="audit-field" for="audit-team-size">
              <span class="audit-field__label">Security team size</span>
              <span class="audit-field__select">
                <select id="audit-team-size" v-model="form.teamSize" class="audit-field__control">
                  <option v-for="size in teamSizeOptions" :key="size" :value="size">{{ size }}</option>
                </select>
                <ChevronDown :size="16" :stroke-width="1.8" aria-hidden="true" />
              </span>
            </label>
          </div>

          <div class="audit-form__row">
            <label class="audit-field" for="audit-compliance">
              <span class="audit-field__label">Compliance target</span>
              <span class="audit-field__select">
                <select id="audit-compliance" v-model="form.complianceTarget" class="audit-field__control">
                  <option v-for="target in complianceOptions" :key="target" :value="target">
                    {{ target }}
                  </option>
                </select>
                <ChevronDown :size="16" :stroke-width="1.8" aria-hidden="true" />
              </span>
            </label>

            <label class="audit-field" for="audit-window">
              <span class="audit-field__label">Preferred window</span>
              <span class="audit-field__select">
                <select id="audit-window" v-model="form.window" class="audit-field__control">
                  <option v-for="window in windowOptions" :key="window" :value="window">
                    {{ window }}
                  </option>
                </select>
                <ChevronDown :size="16" :stroke-width="1.8" aria-hidden="true" />
              </span>
            </label>
          </div>

          <label class="audit-field" :class="{ 'has-error': errors.message }" for="audit-message">
            <span class="audit-field__label">What should we look at?</span>
            <textarea
              id="audit-message"
              v-model.trim="form.message"
              class="audit-field__control audit-field__control--area"
              name="message"
              rows="3"
              placeholder="Cloud accounts, identity providers, endpoints, compliance target…"
              :aria-invalid="Boolean(errors.message)"
            />
            <span v-if="errors.message" class="audit-field__error" role="alert">
              {{ errors.message }}
            </span>
          </label>
        </div>

        <div class="audit-form__honeypot" aria-hidden="true">
          <label for="audit-website">Website</label>
          <input id="audit-website" v-model="form.website" type="text" name="website" tabindex="-1" autocomplete="off" />
        </div>

        <label class="audit-form__consent" :class="{ 'has-error': errors.consent }">
          <input v-model="form.consent" class="audit-form__checkbox" type="checkbox" name="consent" />
          <span>I agree to be contacted about this request. Data stays with the Corvus team.</span>
        </label>
        <p v-if="errors.consent" class="audit-field__error" role="alert">{{ errors.consent }}</p>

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

.audit-field {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 8px;
}

.audit-field__label {
  color: #3f3f3f;
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
}

.audit-field__control {
  width: 100%;
  height: 50px;
  padding: 0 16px;
  border: 1px solid var(--neutral-200);
  border-radius: 14px;
  background: var(--paper-100);
  color: var(--ink-900);
  font: inherit;
  font-size: 15px;
  line-height: 20px;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.audit-field__control::placeholder {
  color: var(--neutral-600);
  opacity: 1;
}

.audit-field__control:focus {
  outline: none;
  border-color: var(--accent-500);
  box-shadow: 0 0 0 3px rgba(255, 90, 42, 0.14);
}

.audit-field.has-error .audit-field__control {
  border-color: var(--accent-700);
  box-shadow: 0 0 0 3px rgba(194, 64, 28, 0.1);
}

.audit-field__select {
  position: relative;
  display: block;
}

.audit-field__select select {
  appearance: none;
  padding-right: 40px;
  cursor: pointer;
}

.audit-field__select > svg {
  position: absolute;
  top: 50%;
  right: 16px;
  color: var(--neutral-600);
  pointer-events: none;
  transform: translateY(-50%);
}

.audit-field__control--area {
  height: 112px;
  min-height: 112px;
  padding: 14px 16px;
  line-height: 23px;
  resize: vertical;
}

.audit-field__error {
  margin-top: 2px;
  color: var(--accent-700);
  font-size: 12px;
  line-height: 18px;
}

.audit-form__honeypot {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.audit-form__consent {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: var(--neutral-600);
  font-size: 12px;
  line-height: 18px;
  cursor: pointer;
}

.audit-form__checkbox {
  width: 18px;
  height: 18px;
  flex: none;
  margin: 0;
  accent-color: var(--ink-900);
  cursor: pointer;
}

.audit-form__consent.has-error {
  color: var(--accent-700);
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
