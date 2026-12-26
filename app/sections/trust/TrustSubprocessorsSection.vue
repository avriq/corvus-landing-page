<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { trustSubprocessors } from '~/data/trust'
</script>

<template>
  <section id="subprocessors" class="section trust-processors" aria-labelledby="trust-processors-title">
    <div class="container trust-processors__inner">
      <div class="trust-processors__head" v-reveal>
        <div class="trust-processors__heading">
          <p class="section-label trust-processors__eyebrow">
            <span class="section-label__mark" aria-hidden="true" />
            SUBPROCESSORS
          </p>
          <h2 id="trust-processors-title" class="section-title trust-processors__title">
            Named, scoped.<br />
            <span class="dim">Continuously reviewed.</span>
          </h2>
        </div>
        <div class="trust-processors__meta">
          <span class="trust-processors__updated">LAST UPDATED / DEC 2026</span>
          <p>
            We notify customers before adding a subprocessor. Subscribe to changes or request
            our DPA.
          </p>
        </div>
      </div>

      <div class="trust-processors__scroll" v-reveal="60">
        <table class="trust-processors__table">
          <thead>
            <tr>
              <th scope="col">PROVIDER</th>
              <th scope="col">PURPOSE</th>
              <th scope="col">DATA CATEGORY</th>
              <th scope="col">REGION</th>
              <th scope="col">STATUS</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="processor in trustSubprocessors" :key="processor.provider">
              <th scope="row">{{ processor.provider }}</th>
              <td>{{ processor.purpose }}</td>
              <td>{{ processor.data }}</td>
              <td class="trust-processors__region">{{ processor.region }}</td>
              <td class="trust-processors__status-cell">
                <span class="trust-processors__status">
                  <span aria-hidden="true" />
                  ACTIVE
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="trust-processors__foot" v-reveal>
        <p>List reviewed quarterly and on material change.</p>
        <a href="mailto:security@corvus.security?subject=Data%20Processing%20Agreement%20request">
          Request DPA
          <ArrowUpRight :size="14" :stroke-width="2" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.trust-processors {
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--paper-100);
}

.trust-processors__inner {
  display: flex;
  flex-direction: column;
  gap: 48px;
}

.trust-processors__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.trust-processors__heading {
  display: flex;
  max-width: 680px;
  flex-direction: column;
  gap: 20px;
}

.trust-processors__eyebrow {
  padding-top: 0;
}

.trust-processors__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.trust-processors__meta {
  display: flex;
  max-width: 380px;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
  text-align: right;
}

.trust-processors__updated {
  display: inline-flex;
  min-height: 32px;
  align-items: center;
  padding: 0 12px;
  border: 1px solid var(--neutral-200);
  border-radius: var(--radius-full);
  background: var(--paper-50);
  color: var(--neutral-600);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
  white-space: nowrap;
}

.trust-processors__meta p {
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 23px;
}

.trust-processors__scroll {
  overflow-x: auto;
  border: 1px solid var(--neutral-200);
  border-radius: var(--radius-2xl);
  background: var(--paper-50);
  -webkit-overflow-scrolling: touch;
}

.trust-processors__table {
  width: 100%;
  min-width: 1040px;
  border-collapse: collapse;
  table-layout: fixed;
  text-align: left;
}

.trust-processors__table th,
.trust-processors__table td {
  padding: 18px 0;
  vertical-align: middle;
}

.trust-processors__table th:first-child,
.trust-processors__table td:first-child {
  padding-left: 24px;
  width: 316px;
}

.trust-processors__table th:nth-child(2),
.trust-processors__table td:nth-child(2) {
  width: 340px;
}

.trust-processors__table th:nth-child(3),
.trust-processors__table td:nth-child(3) {
  width: 300px;
}

.trust-processors__table th:nth-child(4),
.trust-processors__table td:nth-child(4) {
  width: 140px;
}

.trust-processors__table th:last-child,
.trust-processors__table td:last-child {
  padding-right: 24px;
  text-align: right;
}

.trust-processors__table thead th {
  padding-top: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--neutral-100);
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
  white-space: nowrap;
}

.trust-processors__table tbody tr + tr th,
.trust-processors__table tbody tr + tr td {
  border-top: 1px solid var(--neutral-100);
}

.trust-processors__table tbody th {
  color: var(--ink-900);
  font-size: 15px;
  font-weight: 500;
  line-height: 23px;
}

.trust-processors__table tbody td {
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 20px;
}

.trust-processors__table tbody td.trust-processors__region {
  color: var(--neutral-600);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.trust-processors__status-cell {
  white-space: nowrap;
}

.trust-processors__status {
  display: inline-flex;
  min-height: 28px;
  align-items: center;
  gap: 6px;
  padding: 0 10px;
  border-radius: var(--radius-full);
  background: rgba(123, 242, 168, 0.24);
  color: #146c43;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.trust-processors__status > span {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #1a9b61;
}

.trust-processors__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.trust-processors__foot p {
  color: var(--neutral-600);
  font-size: 12px;
  line-height: 18px;
}

.trust-processors__foot a {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  gap: 6px;
  color: var(--accent-700);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  transition: color 0.2s ease;
}

.trust-processors__foot a svg {
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

@media (hover: hover) {
  .trust-processors__foot a:hover {
    color: var(--accent-600);
  }

  .trust-processors__foot a:hover svg {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 980px) {
  .trust-processors__head {
    align-items: flex-start;
    flex-direction: column;
    gap: 24px;
  }

  .trust-processors__meta {
    align-items: flex-start;
    max-width: 520px;
    text-align: left;
  }
}

@media (max-width: 760px) {
  .trust-processors {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .trust-processors__inner {
    gap: 36px;
  }

  .trust-processors__scroll {
    border-radius: 24px;
  }
}
</style>
