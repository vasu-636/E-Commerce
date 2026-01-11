import React from 'react'

const Hero = () => {
    return (
        <section className="bg-linear-to-r from-primary to-green-700 text-white pt-28 pb-20">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
                <div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">
                        Discover Amazing Products
                    </h1>
                    <p className="text-lg mb-8">
                        Shop the latest trends with unbeatable prices.
                    </p>
                    <div className="flex gap-4">
                        <button className="bg-accent px-6 py-3 rounded-lg font-semibold">
                            Shop Now
                        </button>
                        <button className="border border-white px-6 py-3 rounded-lg">
                            View Collection
                        </button>
                    </div>
                </div>

                <div className="hidden md:flex justify-center">
                    <div className="w-72 h-72 bg-white/10 rounded-full flex items-center justify-center text-7xl">
                        🛍️
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero