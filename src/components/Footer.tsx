import Image from "next/image";
import Link from "next/link";

import SignUpButton from "@/components/SignUpButton";

const Footer = () => {
    return (
		<div className="mt-16 flex flex-col items-center md:flex-row md:items-start bg-gray-200 p-8 rounded-lg">
			<div>
				<Link href="/" className="flex items-center">
					<Image 
						src='/e-conomical-logo.svg' 
						alt='E-Conomical Logo'
						width={50}
						height={36}
						className='w-6 h-6 md:w-20 md:h-18'
						loading='eager'
					/>
				</Link>
			</div>
			<div className="flex flex-col items-center md:items-start mt-4 md:mt-0 md:ml-8">
				<h2 className="text-md text-black font-bold">NEWSLETTER</h2>
				<p className="text-sm text-black font-semibold">Don&apos;t misss out on the latest trends.</p>
				<p className="text-sm text-black font-semibold">Sign up for our newsletter today!</p>
				<SignUpButton />
			</div>
		</div>
	)
};

export default Footer;
