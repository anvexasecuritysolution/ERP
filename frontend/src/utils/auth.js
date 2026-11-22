export const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')

  sessionStorage.removeItem('token')
  sessionStorage.removeItem('user')
}