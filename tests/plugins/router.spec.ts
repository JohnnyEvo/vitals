import { describe, it, expect, vi, beforeEach } from 'vitest'
import { router } from '../../src/plugins/router'

describe('Router', () => {
  beforeEach(() => {
    document.title = 'Test'
  })

  it('should have correct routes configured', () => {
    const routes = router.getRoutes()

    expect(routes).toHaveLength(3)

    const rootRoute = routes.find(r => r.path === '/')
    expect(rootRoute).toBeDefined()
    expect(rootRoute?.redirect).toBe('/patients')

    const patientsRoute = routes.find(r => r.path === '/patients')
    expect(patientsRoute).toBeDefined()
    expect(patientsRoute?.name).toBe('patients')
    expect(patientsRoute?.meta.title).toBe('Liste des patients')

    const patientDetailRoute = routes.find(r => r.path === '/patients/:id')
    expect(patientDetailRoute).toBeDefined()
    expect(patientDetailRoute?.name).toBe('patient-detail')
    expect(patientDetailRoute?.meta.title).toBe('Détail du patient')
  })

  it('should update document title on navigation', async () => {
    await router.push('/patients')
    await router.isReady()

    expect(document.title).toBe('Liste des patients - Vitals')
  })

  it('should update document title for patient detail', async () => {
    await router.push('/patients/1')
    await router.isReady()

    expect(document.title).toBe('Détail du patient - Vitals')
  })

  it('should handle navigation to root and redirect', async () => {
    await router.push('/')
    await router.isReady()

    expect(router.currentRoute.value.path).toBe('/patients')
  })
})
