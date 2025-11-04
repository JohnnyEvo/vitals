<script setup lang="ts">
import { useI18n } from 'vue-i18n'

type DataTableRow = {
  [key: string]: string | number
}

export type DataTableProps = {
  headers: string[]
  rows: DataTableRow[]
}

const { t } = useI18n()
const { headers, rows } = defineProps<DataTableProps>()
</script>

<template>
  <div class="overflow-x-auto">
    <table class="table table-xs table-fixed">
      <thead>
        <tr>
          <th v-for="header in headers" :key="header" class="whitespace-normal text-xs">
            {{ t(`patients.measurements.columns.${header}`) }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, index) in rows" :key="index">
          <td v-for="header in headers" :key="header" class="whitespace-normal text-xs">
            {{ row[header] }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
