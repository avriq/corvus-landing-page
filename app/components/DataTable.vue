<script setup lang="ts">
interface DataTableCell {
  text: string
  status?: string
}

interface DataTableColumn {
  key: string
  label: string
  width?: string
  mono?: boolean
  align?: string
  primary?: boolean
}

type DataTableRow = Record<string, string | DataTableCell>

const props = withDefaults(
  defineProps<{
    columns: DataTableColumn[]
    rows: DataTableRow[]
    minWidth?: string
    ariaLabel?: string
  }>(),
  {
    minWidth: '1040px',
    ariaLabel: 'Data table'
  }
)

const gridTemplate = computed(() =>
  props.columns.map((column) => column.width || 'minmax(0, 1fr)').join(' ')
)

function isCell(value: unknown): value is DataTableCell {
  return typeof value === 'object' && value !== null && 'text' in value
}

function cellText(value: unknown): string {
  if (isCell(value)) return value.text
  return value == null ? '' : String(value)
}

function cellStatus(value: unknown): string | undefined {
  return isCell(value) ? value.status : undefined
}
</script>

<template>
  <div class="data-table" role="region" :aria-label="props.ariaLabel" tabindex="0">
    <div class="data-table__surface" :style="{ minWidth: props.minWidth }">
      <div class="data-table__row data-table__row--head" role="row">
        <div
          v-for="column in props.columns"
          :key="column.key"
          class="data-table__cell data-table__head-cell"
          :style="{ textAlign: column.align === 'right' ? 'right' : 'left' }"
          role="columnheader"
        >
          {{ column.label }}
        </div>
      </div>

      <div
        v-for="(row, rowIndex) in props.rows"
        :key="rowIndex"
        class="data-table__row"
        role="row"
      >
        <div
          v-for="column in props.columns"
          :key="column.key"
          class="data-table__cell"
          :class="{
            'is-primary': column.primary,
            'is-mono': column.mono,
            'is-right': column.align === 'right'
          }"
          role="cell"
        >
          <span
            v-if="cellStatus(row[column.key])"
            class="data-table__status"
            :class="`is-${cellStatus(row[column.key])}`"
          >
            <i aria-hidden="true" />
            {{ cellText(row[column.key]) }}
          </span>
          <template v-else>{{ cellText(row[column.key]) }}</template>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.data-table {
  width: 100%;
  overflow-x: auto;
  border: 1px solid var(--neutral-200);
  border-radius: var(--radius-2xl);
  background: var(--paper-50);
  -webkit-overflow-scrolling: touch;
}

.data-table__surface {
  width: 100%;
}

.data-table__row {
  display: grid;
  grid-template-columns: v-bind(gridTemplate);
  gap: 24px;
  align-items: center;
  padding: 18px 24px;
  border-top: 1px solid var(--neutral-100);
}

.data-table__row--head {
  padding-top: 16px;
  padding-bottom: 16px;
  border-top: 0;
}

.data-table__cell {
  min-width: 0;
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 20px;
}

.data-table__head-cell {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
  white-space: nowrap;
}

.data-table__cell.is-primary {
  color: var(--ink-900);
  font-size: 15px;
  font-weight: 500;
  line-height: 23px;
}

.data-table__cell.is-mono {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.data-table__cell.is-right {
  text-align: right;
}

.data-table__status {
  display: inline-flex;
  height: 28px;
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
  white-space: nowrap;
}

.data-table__status i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #1a9b61;
}

.data-table__status.is-pending {
  background: rgba(255, 90, 42, 0.12);
  color: var(--accent-700);
}

.data-table__status.is-pending i {
  background: var(--accent-500);
}

.data-table__status.is-neutral {
  background: var(--neutral-100);
  color: var(--neutral-600);
}

.data-table__status.is-neutral i {
  background: var(--neutral-500);
}

@media (max-width: 760px) {
  .data-table__row {
    gap: 16px;
    padding: 16px;
  }
}
</style>
