import Link from "next/link";

const SignUpButton = () => {
    return (
        <button type="button" className="mt-2 rounded-full bg-gray-200 px-1 py-2 text-sm font-semibold text-white">
            <Link href="https://wwww.mallofamerica.com/emails" className="bg-gray-200 py-2 px-20 rounded-full border-black border-2 text-black font-semibold p-2 hover:bg-gray-300">
                SIGN UP
            </Link>
        </button>
    )
}

export default SignUpButton;