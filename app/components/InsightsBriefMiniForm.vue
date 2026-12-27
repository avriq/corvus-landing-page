<script setup lang="ts">
import { ref } from 'vue'

const email = ref('')
const error = ref('')
const formError = ref('')
const sending = ref(false)
const done = ref(false)

async function submit() {
  error.value = ''
  formError.value = ''
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    error.value = 'Please enter a valid work email.'
    return
  }
  if (sending.value) return

  sending.value = true
  try {
    await $fetch('/api/subscribe', {
      method: 'POST',
      body: { email: email.value.trim() }
    })
    done.value = true
  } catch (err) {
    const failure = err as { data?: { statusMessage?: string } }
    formError.value = failure.data?.statusMessage || 'Something went wrong. Please try again.'
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <aside class="brief-mini" aria-label="The Corvus Brief newsletter">
    <p class="brief-mini__kicker">THE CORVUS BRIEF</p>

    <template v-if="done">
      <h2>You’re on the list.</h2>
      <p class="brief-mini__body">
        The next field note will land at <strong>{{ email }}</strong>. Unsubscribe anytime.
      </p>
      <button type="button" class="brief-mini__reset" @click="done = false; email = ''">
        Add another email
      </button>
    </template>

    <template v-else>
      <h2>One good idea, twice a month.</h2>
      <p class="brief-mini__body">Field notes for people who defend the business.</p>
      <form class="brief-mini__form" novalidate @submit.prevent="submit">
        <label class="sr-only" for="brief-mini-email">Work email</label>
        <input
          id="brief-mini-email"
          v-model="email"
          class="brief-mini__input"
          :class="{ 'has-error': Boolean(error) }"
          type="email"
          name="email"
          autocomplete="email"
          placeholder="you@company.com"
          :aria-invalid="Boolean(error)"
          :aria-describedby="error ? 'brief-mini-error' : undefined"
        />
        <p v-if="error" id="brief-mini-error" class="brief-mini__error" role="alert">{{ error }}</p>
        <p v-if="formError" class="brief-mini__error" role="alert">{{ formError }}</p>
        <button class="brief-mini__button" type="submit" :disabled="sending">
          {{ sending ? 'Subscribing…' : 'Subscribe' }}
        </button>
      </form>
      <p class="brief-mini__note">Unsubscribe anytime. No spam.</p>
    </template>
  </aside>
</template>

<style scoped>
.brief-mini {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 22px;
  border-radius: var(--radius-xl);
  background: var(--ink-900);
  color: #ffffff;
}

.brief-mini__kicker {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.brief-mini h2 {
  margin: 0;
  color: #ffffff;
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 25px;
}

.brief-mini__body {
  color: #9c9c9c;
  font-size: 12px;
  line-height: 19px;
}

.brief-mini__body strong {
  color: #ffffff;
  font-weight: 500;
}

.brief-mini__form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.brief-mini__input {
  width: 100%;
  height: 42px;
  padding: 0 12px;
  border: 1px solid var(--line-dark);
  border-radius: 12px;
  background: var(--ink-700);
  color: #ffffff;
  font: inherit;
  font-size: 12px;
  line-height: 16px;
  transition: border-color 0.2s ease;
}

.brief-mini__input::placeholder {
  color: var(--neutral-500);
  opacity: 1;
}

.brief-mini__input:focus {
  outline: none;
  border-color: var(--accent-500);
}

.brief-mini__input.has-error {
  border-color: var(--accent-500);
}

.brief-mini__error {
  color: #ff9b7f;
  font-size: 11px;
  line-height: 16px;
}

.brief-mini__button {
  width: 100%;
  height: 42px;
  border-radius: 12px;
  background: var(--accent-500);
  color: var(--accent-contrast);
  font-size: 13px;
  font-weight: 600;
  line-height: 16px;
  transition: background-color 0.2s ease;
}

.brief-mini__button:hover {
  background: var(--accent-glow);
}

.brief-mini__button:disabled {
  cursor: wait;
  opacity: 0.65;
}

.brief-mini__note {
  color: var(--neutral-500);
  font-size: 10px;
  line-height: 14px;
}

.brief-mini__reset {
  width: fit-content;
  min-height: 40px;
  color: var(--accent-500);
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  text-decoration: underline;
  text-underline-offset: 4px;
}
</style>
