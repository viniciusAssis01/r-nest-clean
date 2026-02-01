import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { IAnswerCommentsRepository } from "../repositories/answer-comments-repository";
import { AnswerComment } from "../../enterprise/entities/answer-comment";
import { IAnswerRepository } from "../repositories/answers-repository";
import { left, right, TEither } from "@/core/either";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";

interface ICommentOnAnswerUseCaseRequest {
	authorId: string;
	content: string;
	answerId: string;
}
type ICommentOnAnswerUseCaseResponse = TEither<
	ResourceNotFoundError,
	{
		answerComment: AnswerComment;
	}
>;

export class CommentOnAnswerUseCase {
	constructor(
		private answerRepository: IAnswerRepository,
		private answerCommentsRepository: IAnswerCommentsRepository
	) {}

	async execute({
		authorId,
		content,
		answerId,
	}: ICommentOnAnswerUseCaseRequest): Promise<ICommentOnAnswerUseCaseResponse> {
		//antes de comentar uma ques~tao, vamos verificar se a questão existe
		const answer = this.answerRepository.findById(answerId);
		if (!answer) {
			//throw new Error("Answer not found");
			return left(new ResourceNotFoundError());
		}

		const answerComment = AnswerComment.create({
			authorId: new UniqueEntityId(authorId),
			answerId: new UniqueEntityId(answerId),
			content,
		});

		await this.answerCommentsRepository.create(answerComment);

		return right({ answerComment });
	}
}
