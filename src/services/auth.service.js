import apiClient from '@/plugins/axios'

export const login = async (payload) => {
  try {
    const { data } = await apiClient.post('/auth/login', payload)
    return data
  } catch (error) {
    console.log(error)
  }
}

export const register = async (payload) => {
  try {
    const { data } = await apiClient.post('/auth/signup', payload)
    return data
  } catch (error) {
    console.log(error)
  }
}
