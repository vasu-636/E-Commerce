import React from 'react'

const categories = [
    { name: 'Fashion', icon: '👕' },
    { name: 'Electronics', icon: '💻' },
    { name: 'Home & Garden', icon: '🏠' },
    { name: 'Sports', icon: '🏋️' },
]

const CategorySection = () => {
    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-3xl font-bold text-center mb-10">
                    Shop by Category
                </h2>

                <div className="grid md:grid-cols-4 gap-6">
                    {categories.map(cat => (
                        <div
                            key={cat.name}
                            className="bg-white p-8 rounded-xl shadow hover:-translate-y-1 transition text-center"
                        >
                            <div className="text-5xl mb-4">{cat.icon}</div>
                            <h3 className="font-semibold mb-2">{cat.name}</h3>
                            <button className="text-accent font-medium">Shop Now</button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default CategorySection