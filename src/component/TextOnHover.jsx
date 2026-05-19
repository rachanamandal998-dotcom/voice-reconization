import { Bookmark } from 'lucide-react'
import { useState } from 'react';

export default function TextOnHover() {
    const [saved, setSaved] = useState(false);
    return (
        <div className="flex gap-6 p-10">
            <div className="relative group">
                <button className="p-2 rounded-full hover:bg-gray-200"
                    onClick={() => setSaved(!saved)}>
                    <Bookmark   className={saved ? "text-yellow-500 fill-yellow-500" : ""} />
                </button>

                <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2
             bg-black text-white text-xs px-1 py-1 rounded
              transition-opacity pointer-events-none opacity-0 group-hover:opacity-100 whitespace-nowrap"> Save  </span>
            </div>
        </div>
    )
}

