import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { Answer } from "../../enterprise/entities/answer";
import { IAnswerRepository } from "../repositories/answers-repository";
import { right, TEither } from "@/core/either";
import { AnswerAttachment } from "../../enterprise/entities/answer-attachment";
import { AnswerAttachmentList } from "../../enterprise/entities/answer-attachment-list";

interface IAnswerQuestionUseCaseRequest {
	instructorId: string;
	questionId: string;
	attachmentsIds: string[];
	content: string;
}

type IAnswerQuestionUseCaseResponse = TEither<null, { answer: Answer }>;

export class AnswerQuestionUseCase {
	constructor(private answersRepository: IAnswerRepository) {}

	async execute({
		instructorId,
		questionId,
		content,
		attachmentsIds,
	}: IAnswerQuestionUseCaseRequest): Promise<IAnswerQuestionUseCaseResponse> {
		const answer = Answer.create({
			content,
			authorId: new UniqueEntityId(instructorId),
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
