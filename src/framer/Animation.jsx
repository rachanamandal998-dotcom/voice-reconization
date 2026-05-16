import React from 'react'
import "./Animation.css"
import { motion } from "framer-motion"
function Animation() {
    return (
        <div>Animation
            <motion.div
                className="box"
        

                animate={{
                    x: 1000,
                    rotate: 360,
                }}
                transition={{
                    duration:2,
                    delay:1
                }}>
                    <img 
                    src="https://tse4.mm.bing.net/th/id/OIP.Beb6tlXEPC1DODm9GIda6QHaHk?pid=Api&P=0&h=220"
                    alt='img
                    '/>
            </motion.div>
            <motion.div
                className="circle"

                animate>
            </motion.div>
        </div>
    )
}

export default Animation