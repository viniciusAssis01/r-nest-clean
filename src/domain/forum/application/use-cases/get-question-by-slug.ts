import { left, right, TEither } from "@/core/either";
import { Question } from "../../enterprise/entities/question";
import { QuestionsRepository } from "../repositories/questions-repository";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { Injectable } from "@nestjs/common";

interface IGetQuestionBySlugUseCaseRequest {
	slug: string;
}

type IGetQuestionBySlugUseCaseResponse = TEither<
	ResourceNotFoundError,
	{
		question: Question;
	}
>;

@Injectable()
export class GetQuestionBySlugUseCase {
	constructor(private questionRepository: QuestionsRepository) {}

	async execute({
		slug,
	}: IGetQuestionBySlugUseCaseRequest): Promise<IGetQuestionBySlugUseCaseResponse> {
		//chamar o método do contrato
		const question = await this.questionRepository.findBySlug(slug);

		if (!question) {
			return left(new ResourceNotFoundError());
		}

		return right({
			question,
		});
	}
}
