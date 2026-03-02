import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { Answer } from "../../enterprise/entities/answer";
import { right, TEither } from "@/core/either";
import { AnswerAttachment } from "../../enterprise/entities/answer-attachment";
import { AnswerAttachmentList } from "../../enterprise/entities/answer-attachment-list";
import { AnswerRepository } from "../repositories/answers-repository";
import { Injectable } from "@nestjs/common";

interface IAnswerQuestionUseCaseRequest {
	authorId: string;
	questionId: string;
	attachmentsIds: string[];
	content: string;
}

type IAnswerQuestionUseCaseResponse = TEither<null, { answer: Answer }>;

@Injectable()
export class AnswerQuestionUseCase {
	constructor(private answersRepository: AnswerRepository) {}

	async execute({
		authorId,
		questionId,
		content,
		attachmentsIds,
	}: IAnswerQuestionUseCaseRequest): Promise<IAnswerQuestionUseCaseResponse> {
		const answer = Answer.create({
			content,
			authorId: new UniqueEntityId(authorId),
			questionId: new UniqueEntityId(questionId),
		});

		const answerAttachments = attachmentsIds.map((attachmentId) => {
			return AnswerAttachment.create({
				attachmentId: new UniqueEntityId(attachmentId),
				answerId: answer.id,
			});
		});

		answer.attachments = new AnswerAttachmentList(answerAttachments);

		await this.answersRepository.create(answer);

		return right({ answer });
	}
}
