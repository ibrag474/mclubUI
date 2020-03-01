export function setToken() {
  
}

export function getToken() {
    if (cookies(ctx).auth) {
        return cookies(ctx).auth
    }
}