import { ref } from 'vue'

/**
 * Configuration de l'API depuis les variables d'environnement
 */
const API_BASE_URL = import.meta.env.VITE_API_URL

/**
 * Types de réponse
 */
interface ApiResponse<T> {
  data: T | null
  error: Error | null
  loading: boolean
}

/**
 * Composable pour les appels API
 * Exemple d'utilisation avec l'API mock
 */
export function useApi<T = any>() {
  const data = ref<T | null>(null)
  const error = ref<Error | null>(null)
  const loading = ref(false)

  /**
   * Effectuer une requête GET
   */
  async function get(endpoint: string, options?: RequestInit): Promise<T | null> {
    loading.value = true
    error.value = null

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
        ...options,
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()
      data.value = result
      return result
    } catch (e) {
      error.value = e as Error
      return null
    } finally {
      loading.value = false
    }
  }

  /**
   * Effectuer une requête POST
   */
  async function post(endpoint: string, body: any, options?: RequestInit): Promise<T | null> {
    loading.value = true
    error.value = null

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
        body: JSON.stringify(body),
        ...options,
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()
      data.value = result
      return result
    } catch (e) {
      error.value = e as Error
      return null
    } finally {
      loading.value = false
    }
  }

  /**
   * Effectuer une requête PUT
   */
  async function put(endpoint: string, body: any, options?: RequestInit): Promise<T | null> {
    loading.value = true
    error.value = null

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
        body: JSON.stringify(body),
        ...options,
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()
      data.value = result
      return result
    } catch (e) {
      error.value = e as Error
      return null
    } finally {
      loading.value = false
    }
  }

  /**
   * Effectuer une requête DELETE
   */
  async function del(endpoint: string, options?: RequestInit): Promise<boolean> {
    loading.value = true
    error.value = null

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
        ...options,
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return true
    } catch (e) {
      error.value = e as Error
      return false
    } finally {
      loading.value = false
    }
  }

  return {
    data,
    error,
    loading,
    get,
    post,
    put,
    delete: del,
  }
}

/**
 * Exemple d'utilisation dans un composant :
 *
 * <script setup lang="ts">
 * import { useApi } from '@/composables/useApi'
 * import { onMounted } from 'vue'
 *
 * interface User {
 *   id: number
 *   name: string
 *   email: string
 * }
 *
 * const { data: users, loading, error, get } = useApi<User[]>()
 *
 * onMounted(async () => {
 *   await get('/users')
 * })
 * </script>
 *
 * <template>
 *   <div v-if="loading">Chargement...</div>
 *   <div v-else-if="error">Erreur: {{ error.message }}</div>
 *   <div v-else>
 *     <div v-for="user in users" :key="user.id">
 *       {{ user.name }} - {{ user.email }}
 *     </div>
 *   </div>
 * </template>
 */

