<script setup lang="ts">
import { ref } from 'vue'
import { ArrowUpRight, ChevronRight } from 'lucide-vue-next'
import type { Insight, Plan } from '~/data/landing'
import type { UiKitPreviewKind } from '~/data/documentation'

defineProps<{
  kind: UiKitPreviewKind
}>()

const filterValue = ref('all')
const filterOptions = [
  { label: 'All', value: 'all', count: '12' },
  { label: 'Field notes', value: 'notes', count: '08' }
]

const samplePlan: Plan = {
  id: 'essential',
  name: 'Essential',
  priceAnnual: '$2,400',
  priceMonthly: '$2,900',
  description: 'A clear baseline for teams building their first security program.',
  features: ['Quarterly security audit', 'Email support', 'Baseline hardening'],
  featured: true
}

const sampleInsight: Insight = {
  slug: 'zero-trust-security-explained',
  variant: 'vortex',
  tag: 'FIELD NOTE / 04',
  title: 'Zero trust, explained.',
  description: 'What it changes, what it does not, and where to start.'
}

const tableColumns = [
  { key: 'provider', label: 'PROVIDER', width: 'minmax(0, 1fr)', primary: true },
  { key: 'status', label: 'STATUS', width: '104px', align: 'right' }
]

const tableRows = [
  { provider: 'Amazon Web Services', status: { text: 'ACTIVE', status: 'active' } },
  { provider: 'Google Cloud', status: { text: 'PENDING', status: 'pending' } }
]

const serviceIndexItems = [
  { index: '01', slug: 'penetration-testing', title: 'Penetration testing' },
  { index: '02', slug: 'security-monitoring', title: 'Security monitoring' },
  { index: '03', slug: 'incident-response', title: 'Incident response' }
]

const avatarStackItems = [
  { initials: 'AR', tone: 'dark' as const },
  { initials: 'MC', tone: 'accent' as const }
]

const textValue = ref('Jane Doe')
const selectValue = ref('health')
const textareaValue = ref('We need a 30-day exposure review across cloud and identity.')
const checkboxValue = ref(true)
const radioValue = ref('audit')
const switchValue = ref(true)
const numberValue = ref(12)
const sliderValue = ref(70)
const dateValue = ref('2026-12-27')
const searchValue = ref('ransomware')
const fileValue = ref<File | null>(null)
</script>

<template>
  <div class="uip">
    <SplitButton
      v-if="kind === 'split-button'"
      label="Talk to an expert"
      tone="dark"
      size="md"
      href="/schedule-audit"
    />

    <button v-else-if="kind === 'plan-cta'" type="button" class="uip-plan-cta">
      <span>Schedule audit</span>
      <ChevronRight :size="16" :stroke-width="2" aria-hidden="true" />
    </button>

    <ButtonLink v-else-if="kind === 'button-link'" to="/documentation/foundations#themes" icon="arrow">
      View predefined themes
    </ButtonLink>

    <span v-else-if="kind === 'arrow-icon'" class="uip-icon">
      <ArrowUpRight :size="24" :stroke-width="1.8" aria-hidden="true" />
    </span>

    <SectionLabel v-else-if="kind === 'section-label'">FIELD NOTE / 01</SectionLabel>

    <StatusChip v-else-if="kind === 'status-chip'" tone="dark">
      Threat level: monitored
    </StatusChip>

    <AvatarInitials v-else-if="kind === 'avatar-initials'" initials="AR" size="lg" tone="dark" />

    <AvatarStack v-else-if="kind === 'avatar-stack'" :items="avatarStackItems" count="100+" />

    <div v-else-if="kind === 'stat-card'" class="uip__wide">
      <StatCard
        value="$78M"
        description="Potential losses prevented through proactive threat detection and incident response."
      />
    </div>

    <div v-else-if="kind === 'service-card'" class="uip__wide">
      <ServiceCard
        index="01"
        slug="penetration-testing"
        title="Penetration testing"
        description="Real-world attack simulation across your external and internal surfaces."
      />
    </div>

    <div v-else-if="kind === 'testimonial-card'" class="uip__scale uip__scale--testimonial">
      <TestimonialCard
        quote="Resilience is rehearsed, not improvised. The first hour decides the rest."
        name="Maya Chen"
        role="VP Security, Northstar Bank"
        monogram="MC"
      />
    </div>

    <div v-else-if="kind === 'case-card'" class="uip__scale uip__scale--case">
      <CaseArt variant="finance" meta="BANKING / 01" />
    </div>

    <div v-else-if="kind === 'insight-card'" class="uip__scale uip__scale--insight">
      <InsightCard :item="sampleInsight" />
    </div>

    <div v-else-if="kind === 'plan-card'" class="uip__scale uip__scale--plan">
      <PlanCard :plan="samplePlan" billing="annually" />
    </div>

    <div v-else-if="kind === 'faq-item'" class="uip__wide">
      <FaqItem
        id="uip-faq"
        question="How fast can you start?"
        answer="Most audits begin within five business days after scope is confirmed."
        :open="true"
      />
    </div>

    <div v-else-if="kind === 'filter-toolbar'" class="uip__wide">
      <FilterToolbar v-model="filterValue" :options="filterOptions" />
    </div>

    <ShareButtons
      v-else-if="kind === 'share-buttons'"
      url="https://corvus.security/insights/zero-trust-security-explained"
      title="Zero trust, explained."
    />

    <div v-else-if="kind === 'audit-form'" class="uip__form-scale uip__form-scale--audit">
      <AuditRequestForm />
    </div>

    <div v-else-if="kind === 'trust-form'" class="uip__form-scale uip__form-scale--trust">
      <TrustReportForm />
    </div>

    <div v-else-if="kind === 'brief-form'" class="uip__form-scale uip__form-scale--brief">
      <InsightsBriefForm />
    </div>

    <div v-else-if="kind === 'brief-mini'" class="uip__form-scale uip__form-scale--mini">
      <InsightsBriefMiniForm />
    </div>

    <div v-else-if="kind === 'data-table'" class="uip__wide">
      <DataTable :columns="tableColumns" :rows="tableRows" min-width="100%" aria-label="Sample status table" />
    </div>

    <div v-else-if="kind === 'pull-quote'" class="uip__wide">
      <PullQuote
        quote="Resilience is rehearsed, not improvised."
        attribution="Corvus / Field note 04"
      />
    </div>

    <div v-else-if="kind === 'field-note'" class="uip__wide">
      <FieldNoteCallout
        label="FIELD NOTE / 01"
        text="Recovery starts long before the incident. Write the first-hour plan while the room is calm."
      />
    </div>

    <div v-else-if="kind === 'playbook-card'" class="uip__wide">
      <PlaybookCard
        index="01"
        title="Map the first hour"
        body="Define who decides, who communicates and what evidence gets preserved."
        icon="shield"
      />
    </div>

    <div v-else-if="kind === 'field-text'" class="uip__field">
      <FieldText v-model="textValue" label="Full name" placeholder="Jane Doe" />
    </div>

    <div v-else-if="kind === 'field-select'" class="uip__field">
      <FieldSelect v-model="selectValue" label="Theme" :options="['health', 'insurance', 'saas-tech']" />
    </div>

    <div v-else-if="kind === 'field-textarea'" class="uip__field">
      <FieldTextarea v-model="textareaValue" label="Message" placeholder="What should we look at?" />
    </div>

    <div v-else-if="kind === 'control-checkbox'" class="uip__field">
      <ControlCheckbox v-model="checkboxValue" label="I agree to be contacted" />
    </div>

    <div v-else-if="kind === 'control-radio'" class="uip__field">
      <ControlRadio v-model="radioValue" name="uip-scope" label="30-day audit" value="audit" />
    </div>

    <div v-else-if="kind === 'control-switch'" class="uip__field">
      <ControlSwitch v-model="switchValue" label="Email alerts" />
    </div>

    <div v-else-if="kind === 'field-number'" class="uip__field">
      <FieldNumber v-model="numberValue" label="Team size" :min="1" :max="50" />
    </div>

    <div v-else-if="kind === 'control-slider'" class="uip__field">
      <ControlSlider v-model="sliderValue" label="Readiness" suffix="%" />
    </div>

    <div v-else-if="kind === 'field-date'" class="uip__field">
      <FieldDate v-model="dateValue" label="Target date" />
    </div>

    <div v-else-if="kind === 'field-search'" class="uip__field">
      <FieldSearch v-model="searchValue" placeholder="Search insights" />
    </div>

    <div v-else-if="kind === 'field-file'" class="uip__field">
      <FieldFile v-model="fileValue" label="Attachment" />
    </div>

    <div v-else-if="kind === 'value-card'" class="uip__wide">
      <ValueCard
        index="01"
        icon="scan"
        title="See exposure earlier"
        body="Continuous visibility across cloud, identity and endpoints."
        tag="SIGNAL / EARLY"
      />
    </div>

    <div v-else-if="kind === 'person-card'" class="uip__wide">
      <PersonCard
        index="01"
        initials="AR"
        tag="SECURITY"
        name="Avery Reed"
        role="Principal Architect"
        theme="sand"
      />
    </div>

    <div v-else-if="kind === 'engagement-card'" class="uip__wide">
      <EngagementCard
        tag="RETAINER / 01"
        icon="repeat"
        title="Ongoing defense"
        body="A standing team for monitoring, response and continuous hardening."
        best-for="Best for scale-ups"
        theme="light"
      />
    </div>

    <div v-else-if="kind === 'service-index'" class="uip__scale uip__scale--index">
      <ServiceIndexPanel :items="serviceIndexItems" />
    </div>
  </div>
</template>

<style scoped>
.uip {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: center;
}

.uip__wide {
  width: 100%;
}

.uip__field {
  width: 100%;
  max-width: 340px;
}

.uip__scale {
  flex: none;
}

.uip__scale--testimonial {
  width: 420px;
  zoom: 0.72;
}

.uip__scale--case {
  width: 420px;
  zoom: 0.74;
}

.uip__scale--insight {
  width: 420px;
  zoom: 0.78;
}

.uip__scale--plan {
  width: 420px;
  zoom: 0.62;
}

.uip__scale--index {
  width: 524px;
  zoom: 0.66;
}

.uip__form-scale {
  flex: none;
}

.uip__form-scale--audit {
  width: 560px;
  zoom: 0.5;
}

.uip__form-scale--trust {
  width: 460px;
  zoom: 0.65;
}

.uip__form-scale--brief {
  width: 430px;
  zoom: 0.72;
}

.uip__form-scale--mini {
  width: 340px;
}

.uip-plan-cta {
  display: flex;
  width: min(280px, 100%);
  height: 48px;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  border: 1px solid var(--accent-500);
  border-radius: 12px;
  background: var(--accent-500);
  color: var(--accent-contrast);
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
}

.uip-icon {
  display: grid;
  width: 48px;
  height: 48px;
  place-items: center;
  border-radius: 14px;
  background: var(--ink-900);
  color: var(--accent-500);
}

@media (max-width: 760px) {
  .uip__scale--testimonial,
  .uip__scale--case,
  .uip__scale--insight,
  .uip__scale--plan {
    width: 360px;
    zoom: 0.6;
  }

  .uip__scale--index {
    width: 440px;
    zoom: 0.48;
  }

  .uip__form-scale--audit {
    width: 560px;
    zoom: 0.36;
  }

  .uip__form-scale--trust {
    width: 460px;
    zoom: 0.46;
  }

  .uip__form-scale--brief {
    width: 430px;
    zoom: 0.5;
  }

  .uip__form-scale--mini {
    width: 100%;
  }
}
</style>
