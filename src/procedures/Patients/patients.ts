export type Patient = {
  id: number
  firstName: string
  lastName: string
  dateOfBirth: string
  gender: 'M' | 'F'
  email: string
  phone: string
  address: string
  bloodType: string
  allergies: string[]
  medicalHistory: string
  doctor: string
  lastVisit: string
  createdAt: string
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public statusText: string
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

export const getPatients = async (): Promise<Patient[]> => {
  const apiUrl = import.meta.env.VITE_API_URL

  if (!apiUrl) {
    throw new Error('VITE_API_URL environment variable is not defined')
  }

  try {
    const response = await fetch(`${apiUrl}/patients`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      signal: AbortSignal.timeout(10000),
    })

    if (!response.ok) {
      throw new ApiError(
        `Failed to fetch patients: ${response.statusText}`,
        response.status,
        response.statusText
      )
    }

    const data = await response.json()
    return data as Patient[]
  } catch (error) {
    if (error instanceof ApiError) {
      throw error
    }

    if (error instanceof TypeError) {
      throw new Error('Network error: Unable to connect to the server')
    }

    if (error instanceof DOMException && error.name === 'TimeoutError') {
      throw new Error('Request timeout: The server took too long to respond')
    }

    throw error
  }
}

export const getPatient = async (patientId: number): Promise<Patient> => {
  const apiUrl = import.meta.env.VITE_API_URL

  if (!apiUrl) {
    throw new Error('VITE_API_URL environment variable is not defined')
  }

  try {
    const response = await fetch(`${apiUrl}/patients/${patientId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      signal: AbortSignal.timeout(10000),
    })

    if (!response.ok) {
      throw new ApiError(
        `Failed to fetch patient: ${response.statusText}`,
        response.status,
        response.statusText
      )
    }

    const data = await response.json()
    return data as Patient
  } catch (error) {
    if (error instanceof ApiError) {
      throw error
    }
    if (error instanceof TypeError) {
      throw new Error('Network error: Unable to connect to the server')
    }

    if (error instanceof DOMException && error.name === 'TimeoutError') {
      throw new Error('Request timeout: The server took too long to respond')
    }

    throw error
  }
}
