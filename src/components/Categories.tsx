"use client"

import { Ticket } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

const categories = [
  {
    name: "Wristbands",
    icon: <Ticket />,
    slug: "wristbands"
  },
  {
    name: "Crayola Experience",
    icon: <Ticket />,
    slug: "crayola-experience"
  }
];

const Categories = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const selectedCategory = searchParams.get("category");

  const handleCategoryChange = (value: string | null) => {
    const params = new URLSearchParams(searchParams);
    params.set("category", value || "All");
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-2 bg-gray-100 p-2 rounded-lg mb-4 text-sm">
        <Suspense fallback={<div>Loading...</div>}>
        {categories.map(category => (
            <div className={`flex items-center justify-center gap-2 cursor-pointer px-2 py-1 rounded-md 
              ${category.slug === selectedCategory ? "bg-white" : "text-gray-500"}`} 
              key={category.name}
              onClick={() => handleCategoryChange(category.slug)}
            >
                {category.icon}
                {category.name}
            </div>
        ))}
        </Suspense>
    </div>
  )
}

export default Categories