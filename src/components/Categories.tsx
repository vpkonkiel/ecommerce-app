"use client"

const Categories = () => {
  const categories = [
    {
        name: "All Products",
    }
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-2 bg-gray-100 p-2 rounded-lg mb-4 text-sm">
        {categories.map(category => (
            <div key={category.name} className="">
                {category.name}
            </div>
        ))}
    </div>
  )
}

export default Categories