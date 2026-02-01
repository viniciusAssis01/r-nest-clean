import { IPaginationParams } from "@/core/repositories/pagination-params";
import { IQuestionCommentsRepository } from "@/domain/forum/application/repositories/question-comments-repository";
import { QuestionComment } from "@/domain/forum/enterprise/entities/question-comment";

export class InMemoryQuestionCommentsRepository
	implements IQuestionCommentsRepository
{
	public items: QuestionComment[] = [];

	async create(questionComments: QuestionComment) {
		this.items.push(questionComments);
	}

	async findById(id: string) {
		const questionComment = this.items.find(
			(item) => item.id.toString() === id
		);
		if (!questionComment) {
			throw new Error("Question comment not found");
		}

		return questionComment;
	}

	async delete(questionComment: QuestionComment) {
		const questionCommentIndex = this.items.findIndex(
			(item) => item.id == questionComment.id
		);

		this.items.splice(questionCommentIndex, 1);
	}

	async findManyByQuestionId(questionId: string, { page }: IPaginationParams) {
		const questionComments = this.items
			.filter((item) => item.questionId.toString() == questionId)
			.slice((page - 1) * 20, page * 20);

		return questionComments;
	}
}
