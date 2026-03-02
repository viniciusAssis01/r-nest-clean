import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import {
	IQuestionCommentProps,
	QuestionComment,
} from "@/domain/forum/enterprise/entities/question-comment";
import { PrismaQuestionCommentMapper } from "@/infra/database/prisma/mappers/prisma-question-comment-mapper";
import { PrismaService } from "@/infra/database/prisma/prisma.service";

import { faker } from "@faker-js/faker";
import { Injectable } from "@nestjs/common";

export function makeQuestionComment(
	override: Partial<IQuestionCommentProps> = {},
	id?: UniqueEntityId,
) {
	const questionComment = QuestionComment.create(
		{
			authorId: new UniqueEntityId(),
			questionId: new UniqueEntityId(),
			content: faker.lorem.text(),
			...override,
		},
		id,
	);

	return questionComment;
}

@Injectable()
export class QuestionCommentFactory {
	constructor(private prisma: PrismaService) {}

	async makePrismaQuestionComment(
		data: Partial<IQuestionCommentProps> = {},
	): Promise<QuestionComment> {
		const questionComment = makeQuestionComment(data);

		//vamos salvar isso no prisma
		await this.prisma.comment.create({
			data: PrismaQuestionCommentMapper.toPrisma(questionComment),
		});

		return questionComment;
	}
}
