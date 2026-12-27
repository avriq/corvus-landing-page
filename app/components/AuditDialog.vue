<script setup lang="ts">
import { nextTick, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { ArrowUpRight, CircleCheck, X } from 'lucide-vue-next'
import { useAudit } from '~/composables/useAudit'

const { isOpen, context, closeAudit } = useAudit()

const form = reactive({
  name: '',
  email: '',
  company: '',
  message: '',
  website: ''
})
const errors = reactive<Record<string, string>>({})
const sending = ref(false)
const formError = ref('')
const status = ref<'idle' | 'success'>('idle')
const panel = ref<HTMLElement | null>(null)
let previousFocus: HTMLElement | null = null

function clearErrors() {
  for (const key of Object.keys(errors)) delete errors[key]
  formError.value = ''
}

function resetForm() {
  Object.assign(form, { name: '', email: '', company: '', message: '', website: '' })
  clearErrors()
  sending.value = false
  status.value = 'idle'
}

function close() {
  closeAudit()
  resetForm()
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
      body: { ...form, context: context.value }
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

watch(isOpen, async (open) => {
  if (typeof document === 'undefined') return
  document.documentElement.style.overflow = open ? 'hidden' : ''

  if (open) {
    previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    resetForm()
    await nextTick()
    panel.value?.focus()
  } else {
    previousFocus?.focus()
    previousFocus = null
  }
})

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') document.documentElement.style.overflow = ''
})
</script>

<template>
  <ClientOnly>
    <Teleport to="body">
      <Transition name="audit">
        <div v-if="isOpen" class="audit" role="presentation" @click.self="close">
          <section
            ref="panel"
            class="audit__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="audit-title"
            tabindex="-1"
            @keydown.esc.stop="close"
          >
            <button class="audit__close" type="button" aria-label="Close audit request" @click="close">
              <X :size="20" :stroke-width="1.8" aria-hidden="true" />
            </button>

            <div v-if="status === 'success'" class="audit__success" role="status">
              <span class="audit__success-icon" aria-hidden="true">
                <CircleCheck :size="30" :stroke-width="1.8" />
              </span>
              <p class="audit__eyebrow"><span class="audit__mark" aria-hidden="true" />REQUEST RECEIVED</p>
              <h2 id="audit-title" class="audit__title">Thanks, {{ form.name.split(' ')[0] }}.</h2>
              <p class="audit__lede">
                A security specialist will reach out at <strong>{{ form.email }}</strong> within 15 minutes
                with the next steps.
              </p>
              <button class="audit__submit" type="button" @click="close">
                Back to the site
                <span class="audit__submit-arrow" aria-hidden="true">
                  <ArrowUpRight :size="18" :stroke-width="2" />
                </span>
              </button>
            </div>

            <template v-else>
              <p class="audit__eyebrow"><span class="audit__mark" aria-hidden="true" />SECURITY AUDIT</p>
              <h2 id="audit-title" class="audit__title">Schedule your audit.</h2>
              <p class="audit__lede">
                Tell us about your environment. A security specialist replies within 15 minutes.
              </p>
              <p v-if="context && context !== 'Security audit'" class="audit__context">
                Interested in: {{ context }}
              </p>

              <form class="audit__form" novalidate @submit.prevent="submit">
                <div class="audit__grid">
                  <label class="audit__field" :class="{ 'has-error': errors.name }">
                    <span>Full name</span>
                    <input
                      v-model.trim="form.name"
                      name="name"
                      type="text"
                      autocomplete="name"
                      placeholder="Alex Morgan"
                      :aria-invalid="errors.name ? 'true' : undefined"
                      :aria-describedby="errors.name ? 'audit-name-error' : undefined"
                    />
                    <small v-if="errors.name" id="audit-name-error" class="audit__field-error">
                      {{ errors.name }}
                    </small>
                  </label>
                  <label class="audit__field" :class="{ 'has-error': errors.email }">
                    <span>Work email</span>
                    <input
                      v-model.trim="form.email"
                      name="email"
                      type="email"
                      autocomplete="email"
                      inputmode="email"
                      placeholder="alex@company.com"
                      :aria-invalid="errors.email ? 'true' : undefined"
                      :aria-describedby="errors.email ? 'audit-email-error' : undefined"
                    />
                    <small v-if="errors.email" id="audit-email-error" class="audit__field-error">
                      {{ errors.email }}
                    </small>
                  </label>
                </div>

                <label class="audit__field" :class="{ 'has-error': errors.company }">
                  <span>Company</span>
                  <input
                    v-model.trim="form.company"
                    name="company"
                    type="text"
                    autocomplete="organization"
                    placeholder="Company name"
                    :aria-invalid="errors.company ? 'true' : undefined"
                    :aria-describedby="errors.company ? 'audit-company-error' : undefined"
                  />
                  <small v-if="errors.company" id="audit-company-error" class="audit__field-error">
                    {{ errors.company }}
                  </small>
                </label>

                <label class="audit__field" :class="{ 'has-error': errors.message }">
                  <span>What should we protect?</span>
                  <textarea
                    v-model.trim="form.message"
                    name="message"
                    rows="4"
                    placeholder="Cloud environment, endpoints, compliance targets, timeline…"
                    :aria-invalid="errors.message ? 'true' : undefined"
                    :aria-describedby="errors.message ? 'audit-message-error' : undefined"
                  />
                  <small v-if="errors.message" id="audit-message-error" class="audit__field-error">
                    {{ errors.message }}
                  </small>
                </label>

                <label class="audit__honeypot" aria-hidden="true">
                  Website
                  <input v-model="form.website" name="website" tabindex="-1" autocomplete="off" />
                </label>

                <p v-if="formError" class="audit__error" role="alert">{{ formError }}</p>

                <button class="audit__submit" type="submit" :disabled="sending">
                  {{ sending ? 'Sending request…' : 'Request audit' }}
                  <span class="audit__submit-arrow" aria-hidden="true">
                    <ArrowUpRight :size="18" :stroke-width="2" />
                  </span>
                </button>
                <p class="audit__privacy">
                  By submitting, you agree to be contacted about your request. We never share your details.
                </p>
              </form>
            </template>
          </section>
        </div>
      </Transition>
    </Teleport>
  </ClientOnly>
</template>

<style scoped>
.audit {
  position: fixed;
  inset: 0;
  z-index: 300;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(6, 6, 6, 0.72);
  backdrop-filter: blur(8px);
}

.audit__panel {
  position: relative;
  width: min(100%, 600px);
  max-height: calc(100dvh - 32px);
  overflow: auto;
  padding: clamp(24px, 4.2vw, 38px);
  border-radius: var(--radius-2xl);
  background: var(--paper-50);
  color: var(--ink-900);
  box-shadow: 0 32px 90px rgba(0, 0, 0, 0.42);
}

.audit__panel:focus {
  outline: none;
}

.audit__close {
  position: absolute;
  top: 18px;
  right: 18px;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: var(--paper-100);
  border: 1px solid var(--neutral-200);
  color: var(--ink-900);
  transition:
    background 0.2s ease,
    transform 0.2s ease;
}

.audit__close:hover {
  background: var(--neutral-100);
  transform: rotate(4deg);
}

.audit__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  margin: 0 0 16px;
  color: var(--neutral-600);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.06em;
}

.audit__mark {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--accent-500);
}

.audit__title {
  max-width: 88%;
  font-size: clamp(32px, 4.2vw, 42px);
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 1.06;
}

.audit__lede {
  max-width: 430px;
  margin-top: 14px;
  color: #5f5f5f;
  font-size: 15px;
  line-height: 23px;
}

.audit__lede strong {
  color: var(--ink-900);
  font-weight: 500;
}

.audit__context {
  display: inline-flex;
  margin-top: 14px;
  padding: 6px 11px;
  border-radius: var(--radius-full);
  background: var(--accent-soft);
  color: #7a2e17;
  font-family: var(--font-mono);
  font-size: 11px;
}

.audit__form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 24px;
}

.audit__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.audit__field {
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
}

.audit__field > span {
  color: #3f3f3f;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.audit__field input,
.audit__field textarea {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid var(--neutral-200);
  border-radius: 12px;
  background: var(--paper-100);
  color: var(--ink-900);
  font-size: 14px;
  line-height: 20px;
  transition:
    border-color 0.2s ease,
    background 0.2s ease,
    box-shadow 0.2s ease;
}

.audit__field input {
  height: 46px;
}

.audit__field textarea {
  min-height: 108px;
  resize: vertical;
}

.audit__field input::placeholder,
.audit__field textarea::placeholder {
  color: #9a9a9a;
}

.audit__field input:hover,
.audit__field textarea:hover {
  border-color: #c9c9c9;
}

.audit__field input:focus,
.audit__field textarea:focus {
  outline: none;
  border-color: var(--accent-500);
  background: var(--paper-50);
  box-shadow: 0 0 0 3px rgba(255, 90, 42, 0.14);
}

.audit__field.has-error input,
.audit__field.has-error textarea {
  border-color: var(--accent-700);
  background: #fff7f4;
}

.audit__field-error {
  color: #b13310;
  font-size: 12px;
  line-height: 17px;
}

.audit__honeypot {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.audit__error {
  padding: 10px 12px;
  border: 1px solid #f3c5b6;
  border-radius: 12px;
  background: var(--accent-soft);
  color: #7a2e17;
  font-size: 13px;
  line-height: 19px;
}

.audit__submit {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  min-height: 52px;
  padding: 4px 4px 4px 18px;
  border-radius: var(--radius-control);
  background: var(--ink-900);
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  text-align: left;
  transition:
    background 0.2s ease,
    transform 0.2s ease;
}

.audit__submit:hover:not(:disabled) {
  background: #202020;
}

.audit__submit:active:not(:disabled) {
  transform: scale(0.995);
}

.audit__submit:disabled {
  cursor: progress;
  opacity: 0.68;
}

.audit__submit-arrow {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex: none;
  border-radius: 11px;
  background: #ffffff;
  color: var(--ink-900);
  transition: transform 0.25s var(--ease-out);
}

.audit__submit:hover:not(:disabled) .audit__submit-arrow {
  transform: translate(2px, -2px);
}

.audit__privacy {
  color: #7a7a7a;
  font-size: 12px;
  line-height: 18px;
  text-align: center;
}

.audit__success {
  padding-block: 8px 4px;
}

.audit__success-icon {
  display: grid;
  place-items: center;
  width: 62px;
  height: 62px;
  margin-bottom: 22px;
  border-radius: 18px;
  background: var(--accent-soft);
  color: var(--accent-700);
}

.audit__success .audit__submit {
  margin-top: 28px;
}

.audit-enter-active,
.audit-leave-active {
  transition: opacity 0.25s ease;
}

.audit-enter-active .audit__panel,
.audit-leave-active .audit__panel {
  transition:
    transform 0.38s var(--ease-out),
    opacity 0.28s ease;
}

.audit-enter-from,
.audit-leave-to {
  opacity: 0;
}

.audit-enter-from .audit__panel,
.audit-leave-to .audit__panel {
  opacity: 0.5;
  transform: translateY(18px) scale(0.98);
}

@media (max-width: 560px) {
  .audit {
    padding: 12px;
    align-items: end;
  }

  .audit__panel {
    max-height: calc(100dvh - 24px);
    border-radius: 24px;
  }

  .audit__grid {
    grid-template-columns: 1fr;
  }
}
</style>
