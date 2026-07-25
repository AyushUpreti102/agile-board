const ACCESS = 'access_token'
const REFRESH = 'refresh_token'

export const getAccessToken = () => localStorage.getItem(ACCESS)

export const setAccessToken = (token) => localStorage.setItem(ACCESS, token)

export const removeAccessToken = () => localStorage.removeItem(ACCESS)

export const getRefreshToken = () => localStorage.getItem(REFRESH)

export const setRefreshToken = (token) => localStorage.setItem(REFRESH, token)

export const removeRefreshToken = () => localStorage.removeItem(REFRESH)

export const clearTokens = () => {
  removeAccessToken()
  removeRefreshToken()
}
