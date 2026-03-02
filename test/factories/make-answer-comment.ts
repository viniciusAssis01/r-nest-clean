import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import {
	AnswerComment,
	IAnswerCommentProps,
} from "@/domain/forum/enterprise/entities/answer-comment";
import { PrismaAnswerCommentMapper } from "@/infra/database/prisma/mappers/prisma-answer-comment";
import { PrismaService } from "@/infra/database/prisma/prisma.service";

import { faker } from "@faker-js/faker";
import { Injectable } from "@nestjs/common";

export function makeAnswerComment(
	override: Partial<IAnswerCommentProps> = {},
	id?: UniqueEntityId,
) {
	const answerComment = AnswerComment.create(
		{
			authorId: new UniqueEntityId(),
			answerId: new UniqueEntityId(),
			content: faker.lorem.text(),
			...override,
		},
		id,
	);

	return answerComment;
}

@Injectable()
export class AnswerCommentFactory {
	constructor(private prisma: PrismaService) {}

	async makePrismaAnswerComment(
		data: Partial<IAnswerCommentProps> = {},
	): Promise<AnswerComment> {
		const answerComment = makeAnswerComment(data);

		//vamos salvar isso no prisma
		await this.prisma.comment.create({
			data: PrismaAnswerCommentMapper.toPrisma(answerComment),
		});

		return answerComment;
	}
}
