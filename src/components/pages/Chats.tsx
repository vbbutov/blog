import { useState } from "react"

export const Chats = () => {
    const [chats, setChats] = useState([])
    return <>
        {chats.map((e) => <div>
            <h4>{e.sender}</h4>
            <span>{e.preview}</span>
        </div>)}
    </>
}