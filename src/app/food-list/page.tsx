'use client';

import { useState } from 'react';

type FoodItem = {
  id: number;
  name: string;
  price: number;
  category: string;
  isRecommended?: boolean;
};

const initialFoods: FoodItem[] = [
  { id: 1, name: 'ข้าวกะเพราไก่', price: 65, category: 'อาหารจานเดียว', isRecommended: true },
  { id: 2, name: 'ข้าวผัดกุ้ง', price: 75, category: 'อาหารจานเดียว' },
  { id: 3, name: 'ต้มยำกุ้ง', price: 120, category: 'กับข้าว', isRecommended: true },
  { id: 4, name: 'ชาไทยเย็น', price: 45, category: 'เครื่องดื่ม' },
];

export default function FoodListPage() {
  const [foods] = useState<FoodItem[]>(initialFoods);
  const [selectedCategory, setSelectedCategory] = useState<string>('ทั้งหมด');

  const categories = ['ทั้งหมด', ...Array.from(new Set(foods.map((food) => food.category)))];
  const filteredFoods = selectedCategory === 'ทั้งหมด'
    ? foods
    : foods.filter((food) => food.category === selectedCategory);

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <section className="mx-auto max-w-5xl">
        <p className="font-semibold text-orange-600">Step 1: Single Component</p>
        <h1 className="mt-2 text-4xl font-bold">Menu Page: รายการอาหารตามสั่ง</h1>
        <p className="mt-3 text-slate-600">หน้านี้เขียนโค้ดทั้งหมดไว้ใน component เดียว เพื่อฝึก map loop, useState และ conditional rendering</p>

        <div className="mt-6 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                selectedCategory === category
                  ? 'bg-orange-600 text-white'
                  : 'bg-white text-slate-700 ring-1 ring-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredFoods.map((food) => (
            <article key={food.id} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold">{food.name}</h2>
                  <p className="mt-1 text-sm text-slate-500">{food.category}</p>
                </div>
                {food.isRecommended && (
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">แนะนำ</span>
                )}
              </div>
              <p className="mt-5 text-2xl font-bold text-orange-600">{food.price} บาท</p>
              <button
                type="button"
                onClick={() => alert(`คุณเลือกเมนู: ${food.name}`)}
                className="mt-5 w-full rounded-xl bg-slate-900 px-4 py-3 font-semibold text-white hover:bg-slate-700"
              >
                เลือกเมนู
              </button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
