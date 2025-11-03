<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { Patient } from '../../procedures/Patients/patients'

const { t } = useI18n()

const props = defineProps<{
  patient: Patient
}>()
</script>

<template>
  <article class="card card-sm shadow-sm card-border">
    <div class="card-body">
      <header>
        <h2 class="card-title">{{ patient.firstName }} {{ patient.lastName }}</h2>
      </header>
      <p>{{ patient.email }}</p>
      <div class="justify-end card-actions">
        <button
          class="btn btn-primary"
          :title="
            t('patients.summary.viewPatient', { name: `${patient.firstName} ${patient.lastName}` })
          "
        >
          {{ t('patients.summary.view') }}
        </button>
      </div>
    </div>
  </article>
</template>
