<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useRegle } from '@regle/core'
import { required, number, string, oneOf } from '@regle/rules'
import type { Measurement, MeasurementType } from '../../procedures/Patients/measurements'

export type FormMeasurePatient = Omit<Measurement, 'id'>

const { t } = useI18n()

const MEASUREMENT_TYPES: readonly MeasurementType[] = [
  'blood_pressure',
  'glucose',
  'weight',
  'cholesterol',
  'temperature',
  'heart_rate',
] as const

const { patientId } = defineProps<{
  patientId: number
}>()

const { r$ } = useRegle(
  {
    type: MEASUREMENT_TYPES[0],
    value: 0,
    unit: 'mg/dL',
    notes: '',
    measuredBy: 'John Doe',
    patientId,
    timestamp: new Date().toISOString(),
  },
  {
    type: { required, oneOf: oneOf(MEASUREMENT_TYPES) },
    value: { required, number },
    unit: { required, minLength: 1 },
    notes: { string },
    measuredBy: { required, minLength: 1 },
  }
)

const emit = defineEmits<{
  (e: 'cancel'): void
  (e: 'save', measurement: FormMeasurePatient): void
}>()

const validate = async () => {
  await r$.$validate()
  if (r$.$invalid) {
    return
  }
  emit('save', r$.$value)
}
</script>

<template>
  <form class="flex flex-col gap-4" @submit.prevent="validate">
    <label for="type" class="select w-full" :class="{ 'input-error': r$.type.$error }">
      <span class="label">{{ t('patients.measurements.type') }}</span>
      <select id="type" v-model="r$.type.$value">
        <option v-for="type in MEASUREMENT_TYPES" :key="type" :value="type">
          {{ t(`patients.measurements.types.${type}`) }}
        </option>
      </select>
      <li
        class="list-none text-error"
        v-for="error of r$.type.$errors"
        :key="error"
        aria-live="assertive"
      >
        {{ error }}
      </li>
    </label>
    <label for="value" class="input w-full" :class="{ 'input-error': r$.value.$error }">
      <span class="label">{{ t('patients.measurements.value') }}</span>
      <input type="number" id="value" v-model="r$.value.$value" />
      <li
        class="list-none text-error"
        v-for="error of r$.value.$errors"
        :key="error"
        aria-live="assertive"
      >
        {{ error }}
      </li>
    </label>
    <label for="unit" class="input w-full" :class="{ 'input-error': r$.unit.$error }">
      <span class="label">{{ t('patients.measurements.unit') }}</span>
      <input type="text" id="unit" v-model="r$.unit.$value" />
      <li
        class="list-none text-error"
        v-for="error of r$.unit.$errors"
        :key="error"
        aria-live="assertive"
      >
        {{ error }}
      </li>
    </label>
    <label for="notes" class="textarea w-full" :class="{ 'textarea-error': r$.notes.$error }">
      <span class="label">{{ t('patients.measurements.notes') }}</span>
      <textarea class="textarea" rows="3" id="notes" v-model="r$.notes.$value"></textarea>
      <li
        class="list-none text-error"
        v-for="error of r$.notes.$errors"
        :key="error"
        aria-live="assertive"
      >
        {{ error }}
      </li>
    </label>
    <label for="measuredBy" class="input w-full" :class="{ 'input-error': r$.measuredBy.$error }">
      <span class="label">{{ t('patients.measurements.measuredBy') }}</span>
      <input type="text" id="measuredBy" v-model="r$.measuredBy.$value" />
      <li
        class="list-none text-error"
        v-for="error of r$.measuredBy.$errors"
        :key="error"
        aria-live="assertive"
      >
        {{ error }}
      </li>
    </label>

    <div class="modal-action">
      <button type="button" class="btn btn-ghost" @click="emit('cancel')">
        {{ t('patients.measurements.addMeasurementModal.cancel') }}
      </button>
      <button class="btn btn-primary" type="submit" :disabled="r$.$invalid">
        {{ t('patients.measurements.addMeasurementModal.save') }}
      </button>
    </div>
  </form>
</template>
