<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ref, onMounted, computed } from 'vue'
import usePatient from '../../composables/usePatient'
import { Patient } from '../../procedures/Patients/patients'
import { useRouteParams } from '@vueuse/router'
import Back from '../../components/Back.vue'
import DataDetailPatient from '../../components/Patients/DataDetailPatient.vue'
import DataMeasuresPatient from '../../components/Patients/DataMeasuresPatient.vue'
import Tabs from '../../components/Tabs.vue'

const { t } = useI18n()

const patientId = useRouteParams<number>('id', undefined, { transform: Number })

const { get: getPatient, loading: loadingPatient } = usePatient()

const patient = ref<Patient | null>(null)

onMounted(async () => {
  patient.value = await getPatient({ patientId: patientId.value })
})

const fullNamePatient = computed(() => {
  return `${patient.value?.firstName} ${patient.value?.lastName}`
})

const tabs = computed(() => [
  { label: t('patients.show.tabs.information'), value: 'information' },
  { label: t('patients.show.tabs.measures'), value: 'measures' },
])

const activeTabValue = ref('information')
</script>

<template>
  <div>
    <div class="flex items-center gap-2">
      <Back />
      <h1 class="text-2xl">{{ t('patients.show.title', { name: fullNamePatient }) }}</h1>
    </div>
    <div :aria-busy="loadingPatient" aria-live="polite" aria-atomic="true">
      <template v-if="loadingPatient">
        <p role="status">{{ t('patients.show.loading') }}</p>
      </template>
      <template v-else-if="patient">
        <Tabs :tabs="tabs" v-model="activeTabValue" />
        <div v-if="activeTabValue === 'information'">
          <DataDetailPatient :patient="patient" />
        </div>
        <div v-if="activeTabValue === 'measures'">
          <DataMeasuresPatient :patient-id="patientId" />
        </div>
      </template>
      <template v-else>
        <p role="status">{{ t('patients.show.error') }}</p>
      </template>
    </div>
  </div>
</template>
