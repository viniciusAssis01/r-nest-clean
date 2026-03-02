import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import {
	AnswerAttachment,
	IAnswerAttachmentProps,
} from "@/domain/forum/enterprise/entities/answer-attachment";
import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { Injectable } from "@nestjs/common";

export function makeAnswerAttachment(
	override: Partial<IAnswerAttachmentProps> = {},
	id?: UniqueEntityId,
) {
	const answerAttachment = AnswerAttachment.create(
		{
			answerId: new UniqueEntityId(),
			attachmentId: new UniqueEntityId(),
			...override,
		},
		id,
	);

	return answerAttachment;
}

@Injectable()
export class AnswerAttachmentFactory {
	constructor(private prisma: PrismaService) {}

	async makePrismaAnswerAttachment(
		data: Partial<IAnswerAttachmentProps> = {},
	): Promise<AnswerAttachment> {
		const answerAttachment = makeAnswerAttachment(data);

		//vamos salvar isso no prisma
		await this.prisma.attachment.update({
			where: {
				id: answerAttachment.attachmentId.toString(),
			},
			data: {
				answerId: answerAttachment.answerId.toString(),
			},
		});

		return answerAttachment;
	}
}
