'use client'

import Register from "@/auth/actions/Register";
import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Field, FieldLabel } from "../ui/field";




export default function RegisterForm({ defaultCode }: { defaultCode: string }) {
    const router = useRouter();
    const [state, formAction] = useActionState(Register, { error: null, success: false });

    useEffect(() => {
        if (state.error) {
            toast.error(state.error)
        }
    }, [state])

    useEffect(() => {
        if (state.success) {
            router.replace("/auth/login");
        }
    }, [router, state.success])

    return (
        <form action={formAction}>
            <Card className="w-xs">
                <CardContent className="flex flex-col gap-4">
                    <div className="text-muted-foreground text-center text-2xl font-semibold">
                        Register:
                    </div>

                    <Field>
                        <FieldLabel htmlFor="input-field-username">Username</FieldLabel>
                        <Input id={"username"} placeholder={"Username"} name="username" autoComplete="username" required />
                    </Field>

                    <Field>
                        <FieldLabel htmlFor="input-field-password">Password</FieldLabel>
                        <Input id={"password"} placeholder={"Password"} name="password" autoComplete="password" type="password" required/>
                    </Field>

                    <Field>
                        <FieldLabel htmlFor="input-field-password">Name</FieldLabel>
                        <Input id={"name"} placeholder={"First Name"} name="name" autoComplete="name" required/>
                    </Field>

                    <Field>
                        <FieldLabel htmlFor="input-field-password">Invite Code</FieldLabel>
                        <Input id={"inviteCode"} placeholder={"Invite Code"} name="inviteCode" required defaultValue={defaultCode}/>
                    </Field>
                
                    <Button className="w-full" type="submit">
                        Register
                    </Button>
                </CardContent>
            </Card>
        </form>
    );
}