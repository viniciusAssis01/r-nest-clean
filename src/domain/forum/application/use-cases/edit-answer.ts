import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { AnswerRepository } from "@/domain/forum/application/repositories/answers-repository";
import { Answer } from "../../enterprise/entities/answer";
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error.ts";
import { left, right, TEither } from "@/core/either";
import { AnswerAttachmentList } from "../../enterprise/entities/answer-attachment-list";
import { AnswerAttachmentsRepository } from "../repositories/answer-attachments-repository";
import { AnswerAttachment } from "../../enterprise/entities/answer-attachment";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { Injectable } from "@nestjs/common";

interface IEditAnswerUseCaseProps {
	authorId: string;
	answerId: string;
	content: string;
	attachmentIds: string[];
}

type IEditAnswerUseCaseResponse = TEither<
	ResourceNotFoundError | NotAllowedError,
	{
		answer: Answer;
	}
>;

@Injectable()
export class EditAnswerUseCase {
	constructor(
		private answerRepository: AnswerRepository,
		private answerAttachmentsRepository: AnswerAttachmentsRepository,
	) {}

	async execute({
		authorId,
		answerId,
		content,
		attachmentIds,
	}: IEditAnswerUseCaseProps): Promise<IEditAnswerUseCaseResponse> {
		const answer = await this.answerRepository.findById(answerId);
		if (!answer) {
			//throw new Error("answer not found.");
			return left(new ResourceNotFoundError());
		}
		if (authorId != answer.authorId.toString()) {
			//throw new Error("Not allowed.");
			return left(new NotAllowedError());
		}

		const currentAnswerAttachments =
			await this.answerAttachmentsRepository.findManyByAnswerId(answerId);

		const answerAttachmentList = new AnswerAttachmentList(
			currentAnswerAttachments,
		);

		const answerAttachments = attachmentIds.map((attachmentId) => {
			return AnswerAttachment.create({
				attachmentId: new UniqueEntityId(attachmentId),
				answerId: answer.id,
			});
		});

		answerAttachmentList.update(answerAttachments);

		answer.attachments = answerAttachmentList;
		answer.content = content;

		await this.answerRepository.save(answer);

		return right({
			answer,
		});
	}
}
