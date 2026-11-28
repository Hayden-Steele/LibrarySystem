import { Button } from "@/components/ui/button";
import Link from "next/link";



export default function NotFound() {
    return (
        <div className="p-4">
            <div className="flex justify-center items-center">

                <div className="flex flex-col gap-2 items-center">
                    <p>404 - Page Not Found</p>
                    <Link href={"/"}><Button>Home</Button></Link>
                </div>

            </div>
        </div>
    )
}