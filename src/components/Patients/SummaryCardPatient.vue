<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import type { Patient } from '../../procedures/Patients/patients'

const { t } = useI18n()

defineProps<{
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
        <RouterLink
          :to="{ name: 'patient-detail', params: { id: patient.id } }"
          class="btn btn-primary"
          :aria-label="
            t('patients.summary.viewPatient', { name: `${patient.firstName} ${patient.lastName}` })
          "
        >
          {{ t('patients.summary.view') }}
        </RouterLink>
      </div>
    </div>
  </article>
</template>
