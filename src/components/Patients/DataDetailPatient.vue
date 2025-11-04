<script setup lang="ts">
import { Patient } from '../../procedures/Patients/patients'
import { computed } from 'vue'
import DefinitionList, { type DataItem } from '../DefinitionList.vue'
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()

const { patient } = defineProps<{
  patient: Patient
}>()

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString(locale.value)
}

const formatGender = (gender: 'M' | 'F') => {
  return gender === 'M' ? t('patients.detail.genderMale') : t('patients.detail.genderFemale')
}

const patientData = computed<DataItem[]>(() => [
  {
    label: t('patients.detail.birthday'),
    value: formatDate(patient.dateOfBirth),
  },
  {
    label: t('patients.detail.gender'),
    value: formatGender(patient.gender),
  },
  {
    label: t('patients.detail.email'),
    value: patient.email,
  },
  {
    label: t('patients.detail.phone'),
    value: patient.phone,
  },
  {
    label: t('patients.detail.address'),
    value: patient.address,
  },
  {
    label: t('patients.detail.bloodType'),
    value: patient.bloodType,
  },
  {
    label: t('patients.detail.allergies'),
    value: patient.allergies.join(', '),
  },
  {
    label: t('patients.detail.medicalHistory'),
    value: patient.medicalHistory,
  },
  {
    label: t('patients.detail.doctor'),
    value: patient.doctor,
  },
])
</script>

<template>
  <h2 class="text-lg font-bold mb-4">{{ t('patients.show.tabs.information') }}</h2>
  <DefinitionList :data="patientData" />
</template>
