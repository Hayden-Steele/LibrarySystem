



export default function AuthLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {

    return (
        <div className="w-screen flex justify-center items-center pt-10">
            {children}
        </div>
    );
}
