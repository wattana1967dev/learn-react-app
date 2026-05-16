'use client';
export default function UserProfile() {

   const fullname = "Wattana Virunhateerasan."
   // const phone = <span>081-234-5678</span>;

   const isShowEmail = true; // false

    return (
       <>
        <h2>{ fullname.toUpperCase() }</h2>
        { isShowEmail && <p>tukkoo2005@gmail.com</p>}
        {/* <p>{phone}</p> */}
       </>
    );   
}