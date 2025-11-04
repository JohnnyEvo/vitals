import { describe, it, expect, beforeEach } from 'vitest'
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

    const patientDetailRoute = routes.find(r => r.path === '/patients/:id')
    expect(patientDetailRoute).toBeDefined()
    expect(patientDetailRoute?.name).toBe('patient-detail')
  })

  it('should handle navigation to root and redirect', async () => {
    await router.push('/')
    await router.isReady()

    expect(router.currentRoute.value.path).toBe('/patients')
  })
})

