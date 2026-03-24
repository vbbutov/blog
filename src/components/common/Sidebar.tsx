import { useState } from "react"
import { Link } from "react-router"

export const Sidebar = () => {
    // const [buttons] = useState([])
    const buttons = [
        {
            label: "Профиль",
            to: "/profile"
        },
        {
            label: "Лента",
            to: "/blog"
        },
        {
            label: "Сообщения",
            to: "/chats"
        },
        {
            label: "Фото",
            to: "/photos"
        },
        {
            label: "Музыка",
            to: "/music"
        }
    ]
    return <nav>
        <ul>
            {
                buttons.map((e) => <li>
                    <Link to={e.to}>{e.label}</Link>
                </li>)
            }
        </ul>
    </nav>
}