//@ts-nocheck
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';

export default function Products({ products }) {
    const add = (pid, qty = 1) =>
        router.post('/cart/add', { product_id: pid, qty });

    return (
        <AppLayout>
            <div className="mx-auto max-w-5xl p-6">
                <Head title="Cà phê Việt – Sản phẩm" />
                <h1 className="mb-4 text-2xl font-semibold">
                    Featured Products
                </h1>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {products.map((p) => {
                        const stockRaw = p.stock ?? 0;
                        const inStock = Number(stockRaw) > 0;
                        return (
                            <div
                                key={p.id}
                                className={`rounded-xl border p-4 ${!inStock ? 'opacity-60' : ''}`}
                            >
                                <div className="h-48 mb-3 flex w-full items-center justify-center overflow-hidden rounded bg-gray-50">
                                    {p.image_url && (
                                        <img
                                            src={p.image_url}
                                            alt={p.name}
                                            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                                        />
                                    )}
                                </div>
                                <h3 className="font-medium">{p.name}</h3>
                                <p className="mb-2 text-sm text-gray-600">
                                    {p.description}
                                </p>

                                <div className="flex items-center justify-between">
                                    <span className="font-semibold">
                                        $
                                        {Number(p.price).toLocaleString(
                                            'en-US',
                                            {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2,
                                            },
                                        )}
                                    </span>
                                    {inStock ? (
                                        <button
                                            className="rounded bg-black px-3 py-1 text-white hover:bg-gray-800"
                                            onClick={() => add(p.id, 1)}
                                        >
                                            + Add To Cart
                                        </button>
                                    ) : (
                                        <span className="text-sm font-medium text-red-600">
                                            Out of Stock
                                        </span>
                                    )}
                                </div>

                                <div className="mt-2 text-xs text-gray-500">
                                    Stock: {Number(stockRaw)}
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-6">
                    <Link href={'/cart'} className="underline">
                        Go to Cart
                    </Link>
                </div>
            </div>
        </AppLayout>
    );
}
