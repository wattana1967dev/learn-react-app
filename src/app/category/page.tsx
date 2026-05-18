'use client';

import { useQuery } from '@tanstack/react-query';

type Category = {
  id: number;
  name: string;
};

async function getCategories(): Promise<Category[]> {
  const response = await fetch('https://api.codingthailand.com/api/category');

  if (!response.ok) {
    throw new Error('Cannot fetch category data');
  }

  const result = await response.json();
  const categories = Array.isArray(result) ? result : result.data;

  return categories.map((category: { id: number | string; name: string }) => ({
    id: Number(category.id),
    name: category.name,
  }));
}

export default function CategoryPage() {
  const { data, error, isPending } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  });

  if (isPending) {
    return <main className="p-10 text-xl font-semibold">Loading categories...</main>;
  }

  if (error) {
    return <main className="p-10 text-red-600">Error: {error.message}</main>;
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <section className="mx-auto max-w-5xl">
        <p className="font-semibold text-blue-600">Step 3: TanStack Query</p>
        <h1 className="mt-2 text-4xl font-bold">Category API Page</h1>
        <p className="mt-3 text-slate-600">
          ดึงข้อมูลจาก https://api.codingthailand.com/api/category แล้วนำมาแสดงบนหน้าเว็บด้วย useQuery
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {data?.map((category) => (
            <article key={category.id} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <p className="text-sm font-semibold text-slate-500">Category ID: {category.id}</p>
              <h2 className="mt-2 text-2xl font-bold">{category.name}</h2>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
