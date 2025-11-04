<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { onMounted, ref } from 'vue'
import SummaryCardPatient from '../../components/Patients/SummaryCardPatient.vue'
import type { Patient } from '../../procedures/Patients/patients'
import usePatients from '../../composables/usePatients'

const { t } = useI18n()

const patients = ref<Patient[]>([])

const { get: getPatients, loading: loadingPatients } = usePatients()

onMounted(async () => {
  patients.value = await getPatients()
})
</script>

<template>
  <div>
    <h1 class="text-2xl mb-4">{{ t('patients.list.title') }}</h1>
    <div :aria-busy="loadingPatients" aria-live="polite" aria-atomic="true">
      <template v-if="loadingPatients">
        <p role="status">{{ t('patients.list.loading') }}</p>
      </template>
      <template v-else-if="patients.length === 0">
        <p role="status">{{ t('patients.list.empty') }}</p>
      </template>
      <ul
        v-else
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        :aria-label="t('patients.list.resultsLabel', { count: patients.length })"
      >
        <li v-for="patient in patients" :key="patient.id">
          <SummaryCardPatient :patient="patient" />
        </li>
      </ul>
    </div>
  </div>
</template>
