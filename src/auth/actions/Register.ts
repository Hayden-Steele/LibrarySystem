'use server'


import { registerUser } from "../auth";


type RegisterState = { error: string | null, success: boolean };

export default async function register(
    prevState: RegisterState,
    formData: FormData
): Promise<RegisterState> {

    const username = formData.get('username') as string;
    const password = formData.get('password') as string;
    const name = formData.get("name") as string
    const inviteCode = formData.get("inviteCode") as string

    try {
        await registerUser(username, password, name, inviteCode);
    } catch {
        return { error: "Incorrect Invite Code", success: false }
    }

    return { error: null, success: true }
}