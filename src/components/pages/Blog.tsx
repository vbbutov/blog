import { useState, type ButtonHTMLAttributes, type DetailedHTMLProps, type MouseEventHandler } from "react"
import type { Post } from "../../models/PostModels"

export const Blog = () => {
    const [posts, setPosts] = useState([])
    return <>
        <AddPostBtn></AddPostBtn>
        <div>
            {
                posts.map((e) => <div>
                    <h3>e.name</h3>
                    <p>e.content</p>
                </div>)
            }
        </div>
    </>

}

const AddPostBtn = () => {
    const [isOpenModal, setIsOpenModal] = useState(false)
    const openAddPostForm = () => {
        setIsOpenModal(!isOpenModal)
    }

    if (!isOpenModal) {
        return <>
            <button onClick={openAddPostForm}>Создать пост </button>
        </>
    } else {
        return <>
            <button onClick={openAddPostForm}>Создать пост</button>
            <AddPostForm></AddPostForm>

        </>
    }

}
// добавить контекст
const AddPostForm = () => {
    const [post, setPost] = useState<Post>({
        name: "",
        content: "",
        likes: 0,
        creator: 0,
    })
    const createPost = () => {
        const res = { ...post }
        console.log("post", post);

    }
    const changeContent = (v) => {
        console.log("v", v.target.value);

    }
    return <div>
        <div className="add-media"></div>
        <textarea onChange={changeContent}></textarea>
        <button onClick={createPost}>Создать</button>
    </div>
}