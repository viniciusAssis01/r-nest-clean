import { left, right, TEither } from "@/core/either";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { QuestionsRepository } from "../repositories/questions-repository";
import { QuestionComment } from "../../enterprise/entities/question-comment";
import { QuestionCommentsRepository } from "../repositories/question-comments-repository";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { Injectable } from "@nestjs/common";

interface ICommentOnQuestionUseCaseRequest {
	authorId: string;
	content: string;
	questionId: string;
}
type ICommentOnQuestionUseCaseResponse = TEither<
	ResourceNotFoundError,
	{
		questionComment: QuestionComment;
	}
>;

@Injectable()
export class CommentOnQuestionUseCase {
	constructor(
		private questionRepository: QuestionsRepository,
		private questionCommentsRepository: QuestionCommentsRepository,
	) {}

	async execute({
		authorId,
		content,
		questionId,
	}: ICommentOnQuestionUseCaseRequest): Promise<ICommentOnQuestionUseCaseResponse> {
		//antes de comentar uma ques~tao, vamos verificar se a questão existe
		const question = this.questionRepository.findById(questionId);
		if (!question) {
			//throw new Error("Question not found");
			left(new ResourceNotFoundError());
		}

		const questionComment = QuestionComment.create({
			authorId: new UniqueEntityId(authorId),
			questionId: new UniqueEntityId(questionId),
			content,
		});

		await this.questionCommentsRepository.create(questionComment);

		return right({ questionComment });
	}
}
