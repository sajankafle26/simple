import React from 'react'
import Image from "next/image";

function page() {
  return (
    <div>
       <h1>This is demo</h1>
      <Image
          className=""
          src="/1.jpg"
          alt="Next.js logo"
          width={280}
          height={108}
           
        />
    </div>
  )
}

export default page