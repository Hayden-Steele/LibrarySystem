import RegisterForm from "@/components/auth/RegisterForm";

export default async function NewUserPage() {

    return (
        <div>
            <RegisterForm defaultCode={""} />
        </div>
    )
}