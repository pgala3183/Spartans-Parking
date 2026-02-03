// Session management utilities
const SESSION_KEY = 'sjsu_parking_user_id'

export const getUserId = () => {
  let userId = sessionStorage.getItem(SESSION_KEY)
  if (!userId) {
    userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    sessionStorage.setItem(SESSION_KEY, userId)
  }
  return userId
}

export const clearUserId = () => {
  sessionStorage.removeItem(SESSION_KEY)
}
