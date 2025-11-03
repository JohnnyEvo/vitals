<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <nav class="navbar bg-base-100 shadow-sm" :aria-label="t('navigation.label')">
    <div class="navbar-start">
      <div class="dropdown">
        <button
          tabindex="0"
          class="btn btn-ghost btn-circle"
          :aria-label="t('navigation.menu')"
          aria-haspopup="true"
          aria-expanded="false"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h7"
            />
          </svg>
        </button>
        <ul
          tabindex="-1"
          role="menu"
          class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          :aria-label="t('navigation.menuItems')"
        >
          <li role="none">
            <RouterLink to="/patients" role="menuitem">{{ t('navigation.patients') }}</RouterLink>
          </li>
        </ul>
      </div>
    </div>
    <div class="navbar-center">
      <RouterLink to="/" class="btn btn-ghost text-xl" :aria-label="t('navigation.home')">{{
        t('app.title')
      }}</RouterLink>
    </div>
  </nav>
</template>
