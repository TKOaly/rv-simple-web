export function isJwtValid(token: string | undefined): boolean {
    if (!token)
        return false

    try {
        const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")))
        return typeof payload?.exp === "number" && payload.exp > Date.now() / 1000
    } catch {
        return false
    }
}
