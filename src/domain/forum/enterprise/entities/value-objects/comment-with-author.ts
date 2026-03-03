import { ValueObject } from "@/core/entities/value-object";

export interface ICommentWithAuthorProps {
	commentId: string;
	content: string;
	authorId: string;
	author: string;
	createdAt: Date;
	updatedAt?: Date | null;
}

export class CommentWithAuthor extends ValueObject<ICommentWithAuthorProps> {
	get commentId() {
		return this.props.commentId;
	}
	get content() {
		return this.props.commentId;
	}
	get authorId() {
		return this.props.commentId;
	}
	get author() {
		return this.props.commentId;
	}
	get createdAt() {
		return this.props.commentId;
	}
	get UpdatedAt() {
		return this.props.commentId;
	}

	static create(props: ICommentWithAuthorProps) {
		return new CommentWithAuthor(props);
	}
}
