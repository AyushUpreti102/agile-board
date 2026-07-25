import apiClient from '@/plugins/axios'
import { getRefreshToken } from '@/utils/authUtils'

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

export const refreshAccessToken = async (payload) => {
  try {
    const { data } = await apiClient.post('/auth/refresh', payload)
    return data
  } catch (error) {
    console.log(error)
  }
}

export const logout = async () => {
  try {
    const { data } = await apiClient.post('/auth/logout', {
      refreshToken: getRefreshToken(),
    })
    return data
  } catch (error) {
    console.log(error)
  }
}
