const TOKEN = 'user_token'

export const getToken = () => localStorage.getItem(TOKEN)

export const storeToken = (val) => localStorage.setItem(TOKEN, val)

export const removeToken = () => localStorage.removeItem(TOKEN)
