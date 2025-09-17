import CatType from "./cat";
import CommentType from "./comment";

type PostType = {
    id: number;
    title: string;
    url: string;
    date: number;
    cats: CatType[];
    note: string;
    comments: CommentType[];
};

export default PostType;