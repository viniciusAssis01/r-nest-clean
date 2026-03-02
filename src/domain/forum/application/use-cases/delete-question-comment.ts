import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { QuestionCommentsRepository } from "../repositories/question-comments-repository";
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error.ts";
import { left, right, TEither } from "@/core/either";
import { Injectable } from "@nestjs/common";

//precisamos receber os arg necessários para os métodos funcionar.
interface IDeleteQuestionCommentUseCaseProps {
	authorId: string;
	questionCommentId: string;
}
type IDeleteQuestionCommentUseCaseResponse = TEither<
	ResourceNotFoundError | NotAllowedError,
	null
>;

@Injectable()
export class DeleteQuestionCommentUseCase {
	constructor(private questionCommentsRepository: QuestionCommentsRepository) {}

	async execute({
		authorId,
		questionCommentId,
	}: IDeleteQuestionCommentUseCaseProps): Promise<IDeleteQuestionCommentUseCaseResponse> {
		const questionComment =
			await this.questionCommentsRepository.findById(questionCommentId);
		if (!questionComment) {
			//throw new Error("Question comment not found.");
			return left(new ResourceNotFoundError());
		}

		if (authorId != questionComment.authorId.toString()) {
			//throw new Error("Not allowed.");
			return left(new NotAllowedError());
		}

		await this.questionCommentsRepository.delete(questionComment);

		return right(null);
	}
}
