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

const getPatients = async (): Promise<Patient[]> => {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/patients`)
  return response.json()
}

export default getPatients
