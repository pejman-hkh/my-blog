type CommentType = {
    id: number;
    name: string;
    date: number;
    note: string;
    answers: CommentType[];
};

export default CommentType;