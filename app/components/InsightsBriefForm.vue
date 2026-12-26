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
  <aside id="brief" class="brief-card" aria-label="The Corvus Brief newsletter">
    <div class="brief-card__head">
      <span>THE CORVUS BRIEF</span>
      <span>TWICE A MONTH</span>
    </div>

    <template v-if="done">
      <h2>You’re on the list.</h2>
      <p class="brief-card__body">
        The next field note will land at <strong>{{ email }}</strong
        >. Unsubscribe anytime.
      </p>
      <button type="button" class="brief-card__reset" @click="done = false; email = ''">
        Add another email
      </button>
    </template>

    <template v-else>
      <h2>Field notes, twice a month.</h2>
      <p class="brief-card__body">
        One practical idea for seeing exposure earlier or responding with less noise. No fluff.
      </p>
      <form class="brief-card__form" novalidate @submit.prevent="submit">
        <label class="sr-only" for="brief-email">Work email</label>
        <input
          id="brief-email"
          v-model="email"
          class="brief-card__input"
          :class="{ 'has-error': Boolean(error) }"
          type="email"
          name="email"
          autocomplete="email"
          placeholder="you@company.com"
          :aria-invalid="Boolean(error)"
          :aria-describedby="error ? 'brief-error' : undefined"
        />
        <p v-if="error" id="brief-error" class="brief-card__error" role="alert">{{ error }}</p>
        <p v-if="formError" class="brief-card__error" role="alert">{{ formError }}</p>
        <div class="brief-card__action">
          <SplitButton
            :label="sending ? 'Subscribing…' : 'Subscribe'"
            tone="light"
            size="md"
            icon="chevron"
            type="submit"
            :disabled="sending"
          />
          <p>Unsubscribe anytime · No spam</p>
        </div>
      </form>
    </template>
  </aside>
</template>

<style scoped>
.brief-card {
  display: flex;
  width: 430px;
  flex: none;
  flex-direction: column;
  gap: 16px;
  padding: 28px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-2xl);
  background: var(--ink-700);
  color: #ffffff;
}

.brief-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.brief-card__head span:first-child {
  color: var(--accent-500);
}

.brief-card__head span:last-child {
  color: var(--neutral-500);
}

.brief-card h2 {
  color: #ffffff;
  font-size: 24px;
  font-weight: 500;
  letter-spacing: -0.025em;
  line-height: 30px;
}

.brief-card__body {
  color: #9c9c9c;
  font-size: 13px;
  line-height: 20px;
}

.brief-card__body strong {
  color: #ffffff;
  font-weight: 500;
}

.brief-card__form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.brief-card__input {
  width: 100%;
  height: 48px;
  padding: 0 16px;
  border: 1px solid var(--ink-500);
  border-radius: 12px;
  background: #111111;
  color: #ffffff;
  font: inherit;
  font-size: 14px;
  line-height: 20px;
  transition: border-color 0.2s ease;
}

.brief-card__input::placeholder {
  color: var(--neutral-500);
  opacity: 1;
}

.brief-card__input:focus {
  outline: none;
  border-color: var(--accent-500);
}

.brief-card__input.has-error {
  border-color: var(--accent-500);
}

.brief-card__error {
  color: #ff9b7f;
  font-size: 12px;
  line-height: 18px;
}

.brief-card__action {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 4px;
}

.brief-card__action p {
  color: var(--neutral-500);
  font-size: 11px;
  line-height: 16px;
  text-align: right;
}

.brief-card__reset {
  width: fit-content;
  min-height: 44px;
  color: var(--accent-500);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  text-decoration: underline;
  text-underline-offset: 4px;
}

@media (max-width: 1120px) {
  .brief-card {
    width: 100%;
    max-width: 520px;
  }
}

@media (max-width: 760px) {
  .brief-card {
    padding: 22px;
    border-radius: 24px;
  }

  .brief-card__action {
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }

  .brief-card__action p {
    text-align: left;
  }
}
</style>
