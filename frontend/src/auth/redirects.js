export function resolveAuthRedirect(from, fallback) {
  let destination = ''
  if (typeof from === 'string') {
    destination = from
  } else if (from && typeof from.pathname === 'string') {
    destination = `${from.pathname}${from.search ?? ''}${from.hash ?? ''}`
  }

  if (
    !destination.startsWith('/')
    || destination.startsWith('//')
    || ['/login', '/register', '/forgot-password'].includes(destination.split(/[?#]/)[0])
  ) {
    return fallback
  }
  return destination
}
