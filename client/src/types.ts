export interface Post {
    id: number;
    title: string;
    author: string;
    createdAt: string;
    updatedAt: string;
    description: string;
    liked: boolean;
    author_id: string;
};

export interface apiProps {
    url?: string;
    method?: string;
    item?: any;
    id?: string;
    params?: any
};

export interface PostsContextType {
    posts: Post[];
    setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
};

export type PostFormProps = {
    newPost: Post;
    setNewPost: React.Dispatch<React.SetStateAction<Post>>;
    addNewPost: (e: React.FormEvent) => void;
    editingPost?: Post;
    loading?: boolean
};

export interface DelConfirmModalProps {
    deletePost: () => void;
    closeDeleteModal: () => void;
    deleting?: boolean;
};

export type searchProps = {
    search: string;
    setSearch: (value: string) => void;
};

export interface paramsProps {
    page?: string | undefined,
    limit?: string | undefined,
    title?: string | undefined
};

export interface notificiationProps {
    message: string | undefined,
    position?: "topRight" | "topLeft" | "bottomLeft" | "bottomRight",
    duration?: number
};

export interface User {
    id: number | string;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
    createdAt: string;
    updatedAt: string;
};

export interface loginFormData {
    email: string;
    password: string;
};

export interface AuthContextDataType {
  isLogined: boolean;
  setIsLogined: React.Dispatch<React.SetStateAction<boolean>>
  user: { id: string } | null;
  setUser: React.Dispatch<React.SetStateAction<{ id: string } | null>>;
};


