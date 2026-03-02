import { right, TEither } from "@/core/either";
import { Question } from "../../enterprise/entities/question";
import { QuestionsRepository } from "../repositories/questions-repository";
import { Injectable } from "@nestjs/common";

interface IFetchRecentQuestionsUseCaseRequest {
	page: number;
}

type IFetchRecentQuestionsUseCaseResponse = TEither<
	null,
	{
		questions: Question[];
	}
>;

@Injectable()
export class FetchRecentQuestionsUseCase {
	constructor(private questionRepository: QuestionsRepository) {}

	//o execute recebe os parâmetros q nossos métodos precisam para funcionar
	async execute({
		page,
	}: IFetchRecentQuestionsUseCaseRequest): Promise<IFetchRecentQuestionsUseCaseResponse> {
		//chamar o método do contrato
		const questions = await this.questionRepository.findManyRecent({ page });

		return right({
			questions,
		});
	}
}
