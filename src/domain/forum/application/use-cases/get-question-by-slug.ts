import { left, right, TEither } from "@/core/either";
import { Question } from "../../enterprise/entities/question";
import { QuestionsRepository } from "../repositories/questions-repository";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";

interface IGetQuestionBySlugRequest {
	slug: string;
}

type IGetQuestionBySlugResponse = TEither<
	ResourceNotFoundError,
	{
		question: Question;
	}
>;

export class GetQuestionBySlugUseCase {
	constructor(private questionRepository: QuestionsRepository) {}

	async execute({
		slug,
	}: IGetQuestionBySlugRequest): Promise<IGetQuestionBySlugResponse> {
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
