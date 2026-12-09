import Login from "../components/login"
import { redirect } from "next/navigation"
import { isTokenValid } from "../utils"

export default async function Page({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const { redir } = await searchParams;
    const redirectUrl = (typeof redir === "string") ? redir : "/userInfo";
    if (await isTokenValid()) {
        redirect(redirectUrl)
    }
    return <>
        <Login redirectUrl={redirectUrl}></Login>
    </>
}
