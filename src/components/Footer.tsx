import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <div className="mt-16 flex flex-col items-center md:flex-row md:items-start bg-gray-200 p-8 rounded-lg">
      <div className="">
        <Link href="/" className="flex items-center">
          <Image
            src="/e-conomical-logo.svg"
            alt="E-Conomical Logo"
            width={50}
            height={36}
          />
        </Link>
        <h3 className="text-lg font-bold mt-4">NEWSLETTER</h3>
        <p>
          Don't miss out on the latest trends.
          <br></br>
          Sign up for our newsletter today!
        </p>
        <button
          type="button"
          className="bg-grey-200 px-4 py-2 rounded mt-2 hover:bg-black hover:text-white transition-colors duration-300"
        >
          Sign Up
        </button>
      </div>
      <div className="mt-8 md:mt-0 md:ml-8">
        <h3 className="text-lg font-bold mt-4">Company</h3>
        <p></p>
      </div>
    </div>
  );
};

export default Footer;
