import { IPaginationParams } from "@/core/repositories/pagination-params";
import { AnswerCommentsRepository } from "@/domain/forum/application/repositories/answer-comments-repository";
import { AnswerComment } from "@/domain/forum/enterprise/entities/answer-comment";

export class InMemoryAnswerCommentsRepository implements AnswerCommentsRepository {
	public items: AnswerComment[] = [];

	async create(answerComment: AnswerComment) {
		this.items.push(answerComment);
	}

	async findById(id: string) {
		const answerComment = this.items.find((item) => item.id.toString() == id);
		if (!answerComment) {
			throw new Error("Answer comment not found.");
		}
		return answerComment;
	}
	async delete(answerComment: AnswerComment): Promise<void> {
		const answerCommentIndex = this.items.findIndex(
			(item) => item.id === answerComment.id,
		);

		this.items.splice(answerCommentIndex, 1);
	}

	async findManyByAnswerId(questionId: string, { page }: IPaginationParams) {
		const questionComments = this.items
			.filter((item) => item.answerId.toString() == questionId)
			.slice((page - 1) * 20, page * 20);

		return questionComments;
	}
}
