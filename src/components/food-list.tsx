'use client';

import { useState } from 'react';

export type FoodItem = {
  id: number;
  name: string;
  price: number;
  category: string;
  isRecommended?: boolean;
};

type FoodListProps = {
  title: string;
  description: string;
  foods: FoodItem[];
};

function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}: {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onSelectCategory(category)}
          className={`rounded-full px-4 py-2 text-sm font-semibold ${
            selectedCategory === category
              ? 'bg-emerald-600 text-white'
              : 'bg-white text-slate-700 ring-1 ring-slate-200'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

function FoodCard({ food }: { food: FoodItem }) {
  return (
    <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">{food.name}</h2>
          <p className="mt-1 text-sm text-slate-500">{food.category}</p>
        </div>
        {food.isRecommended && (
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">แนะนำ</span>
        )}
      </div>
      <p className="mt-5 text-2xl font-bold text-emerald-600">{food.price} บาท</p>
      <button
        type="button"
        onClick={() => alert(`คุณเลือกเมนู: ${food.name}`)}
        className="mt-5 w-full rounded-xl bg-slate-900 px-4 py-3 font-semibold text-white hover:bg-slate-700"
      >
        เลือกเมนู
      </button>
    </article>
  );
}

export default function FoodList({ title, description, foods }: FoodListProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('ทั้งหมด');

  const categories = ['ทั้งหมด', ...Array.from(new Set(foods.map((food) => food.category)))];
  const filteredFoods = selectedCategory === 'ทั้งหมด'
    ? foods
    : foods.filter((food) => food.category === selectedCategory);

  return (
    <section className="mx-auto max-w-5xl">
      <p className="font-semibold text-emerald-600">Step 2: Props + useState + Sub Components</p>
      <h1 className="mt-2 text-4xl font-bold">{title}</h1>
      <p className="mt-3 text-slate-600">{description}</p>

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredFoods.map((food) => (
          <FoodCard key={food.id} food={food} />
        ))}
      </div>
    </section>
  );
}
