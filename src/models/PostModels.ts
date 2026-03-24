export interface Post {
    name: string,
    content: string,
    likes: number,
    creator: number,
    dateCreate?: Date
}

export interface Creator {
    id: number,
    name: string,
    icon: string
}