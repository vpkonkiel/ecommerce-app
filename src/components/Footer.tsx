import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
    return (
		<div className="mt-16 flex flex-col items-center md:flex-row md:items-start bg-gray-200 p-8 rounded-lg">
			<div className="">
				<Link href="/" className="flex items-center gap-2">
					<Image 
						src="/logo.png"
						alt="Mall of America Logo"
						width={36}
						height={36}
						className="w-6 h-6 md:w-9 md:h-9"
					/>
				</Link>
			</div>
		</div>
	)
};

export default Footer;