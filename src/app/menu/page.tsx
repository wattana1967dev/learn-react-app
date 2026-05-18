import FoodList, { type FoodItem } from '@/components/food-list';

const foods: FoodItem[] = [
  { id: 1, name: 'ข้าวกะเพราไก่', price: 65, category: 'อาหารจานเดียว', isRecommended: true },
  { id: 2, name: 'ข้าวผัดกุ้ง', price: 75, category: 'อาหารจานเดียว' },
  { id: 3, name: 'ต้มยำกุ้ง', price: 120, category: 'กับข้าว', isRecommended: true },
  { id: 4, name: 'ผัดไทย', price: 70, category: 'อาหารจานเดียว' },
  { id: 5, name: 'ชาไทยเย็น', price: 45, category: 'เครื่องดื่ม' },
  { id: 6, name: 'น้ำมะนาว', price: 40, category: 'เครื่องดื่ม' },
];

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <FoodList
        title="Menu Page: รายการอาหารตามสั่ง"
        description="หน้านี้แยก component ย่อยแล้ว โดยส่งข้อมูลผ่าน Props และใช้ useState เพื่อกรองหมวดหมู่อาหาร"
        foods={foods}
      />
    </main>
  );
}
