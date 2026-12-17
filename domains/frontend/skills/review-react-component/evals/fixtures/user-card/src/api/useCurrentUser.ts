export function useCurrentUser() {
  return { data: { name: 'Alice', avatarUrl: '/a.png', role: 'admin' as const }, isLoading: false }
}
