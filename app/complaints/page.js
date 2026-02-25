'use client';
import { useEffect, useState } from "react";
export default function Complaints() {
  const [data,setData]=useState([]);
  useEffect(()=>{
    fetch('/api/complaints?page=1')
    .then(res=>res.json())
    .then(res=>setData(res.complaints));
  },[]);
  return (
    <div style={{padding:40}}>
      {data.map(item=>(
        <div key={item._id} style={{border:'1px solid #ccc',padding:15,marginBottom:10}}>
          <h3>{item.name}</h3>
          <p>{item.address}</p>
          <p>{item.complaint}</p>
          <p>Status: {item.status}</p>
        </div>
      ))}
    </div>
  );
}
