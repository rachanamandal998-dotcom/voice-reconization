import React, { useState } from 'react'

function Voice() {
    const [text, setText] = useState("Nepal")
    const startListening = () => {
        const recognition = new window.SpeechRecognition()

        recognition.start()
        recognition.onresult = (event) => {
          setText(event.results[0][0].transcript);
        }
    }


    return (
        <div className="flex justify-center mt-20">
            <div className="flex border rounded-full overflow-hidden">
                <input type="text"
                    value={text}
                    placeholder='Search'
                    className='px-4 py-2 outline-none'
                    readOnly
                />
                <button onClick={startListening} className='px-4 bg-gray-200'>
                    🎤
                </button>
            </div>
        </div>

    )
}

export default Voice