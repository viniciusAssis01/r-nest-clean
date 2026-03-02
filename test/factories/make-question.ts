//make-question.ts
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import {
	IQuestionProps,
	Question,
} from "@/domain/forum/enterprise/entities/question";
import { PrismaQuestionMapper } from "@/infra/database/prisma/mappers/prisma-question-mapper";
import { PrismaService } from "@/infra/database/prisma/prisma.service";

import { faker } from "@faker-js/faker";
import { Injectable } from "@nestjs/common";

export function makeQuestion(
	override: Partial<IQuestionProps> = {},
	id?: UniqueEntityId,
) {
	const question = Question.create(
		{
			authorId: new UniqueEntityId(),
			title: faker.lorem.sentence(),
			content: faker.lorem.text(),
			...override,
		},
		id,
	);

	return question;
}

@Injectable()
export class QuestionFactory {
	constructor(private prisma: PrismaService) {}

	async makePrismaQuestion(
		data: Partial<IQuestionProps> = {},
	): Promise<Question> {
		const question = makeQuestion(data);

		//vamos salvar isso no prisma
		await this.prisma.question.create({
			data: PrismaQuestionMapper.toPrisma(question),
		});

		return question;
	}
}
