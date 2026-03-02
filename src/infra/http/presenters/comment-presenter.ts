//quesiton-presenter.ts

import { Comment } from "@/domain/forum/enterprise/entities/comment";

export class CommentPresenter {
	static toHTTP(comment: Comment<any>) {
		//tbm poderia se chamar presenter
		return {
			id: comment.id.toString(),
			content: comment.content,
			createdAt: comment.createdAt,
			updatedAt: comment.updatedAt,
		};
	}
}
