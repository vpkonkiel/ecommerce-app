import Image from "next/image";
import Link from "next/link";

import SignUpButton from "@/components/SignUpButton";

const Footer = () => {
    return (
		<div className="mt-16 flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between md:gap-0 bg-gray-200 p-8 rounded-lg">
			<div className="flex flex-col gap-4 items-center md:items-start">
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
				<h2 className="text-md text-black font-bold pb-4">NEWSLETTER</h2>
				<p className="text-sm text-black font-semibold">Don&apos;t misss out on the latest trends.</p>
				<p className="text-sm text-black font-semibold">Sign up for our newsletter today!</p>
				<SignUpButton />
			</div>
			<div className="flex flex-col gap-2 items-center md:items-start">
				<h2 className="text-md text-black font-bold">COMPANY</h2>
				<p className="text-sm text-black font-semibold">About MOA®</p>
				<p className="text-sm text-black font-semibold">Press</p>
				<p className="text-sm text-black font-semibold">Employment</p>
				<p className="text-sm text-black font-semibold">Meetings</p>
				<p className="text-sm text-black font-semibold">Contact</p>
			</div>
		</div>
	)
};

export default Footer;
