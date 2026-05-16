'use client';


import { useQuery } from "@tanstack/react-query";

export default function AppProduct() {

   const { isPending, error, data } = useQuery({
    queryKey: ['productData'],
    queryFn: () =>
      fetch('https://backend.codingthailand.com/v2/products').then((res) =>
        res.json(),
      ),
  });

  if (isPending) return <div>'Loading...'</div>;

  if (error) return <div className="text-red-500">เกิดข้อผิดพลาด โปรดลองใหม่: {error.message}</div>;
       
     return (
        <>
         <p>{JSON.stringify(data)}</p>
        </>
     );
}