'use client';

import { useEffect, useState } from "react";

type Props = {
    title: string; // title type string
    isShowDate?: boolean // isShowDate? optional prop, default to false
};

export default function AppFooter({title, isShowDate = false }: Props) {

    // let companyName = 'CodingThailand';

    const [companyName, setcompanyName] = useState('CodingThailand');

    useEffect(() => {
        console.log('use effect 1 จะทำงานครั้งแรก และทุกครั้งที่มีการอัปเดต state');
    });

    useEffect(() => {
        console.log('use effect 2 จะทำงานแค่ครั้งแรกครั้งเดียวเท่านั้น');
    } ,[]);

    useEffect(() => {
        console.log('use effect 3 จะทำงานครั้งแรก และเฉพาะครั้งที่มีการอัปเดตค่า state ที่ส่งเข้ามา');
    } ,[companyName]);

    const handleMouseOver = () => {
        // companyName = 'Facebook';
        setcompanyName('Facebook');
    }

    return (
        <div>
            <p>{title} Footer</p>
            <p onMouseOver={handleMouseOver}>{companyName}</p>
            {isShowDate && <p>วันที่: {new Date().toLocaleDateString()}</p>}
        </div>
    );
}