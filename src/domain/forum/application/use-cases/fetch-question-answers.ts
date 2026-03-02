/* import { InMemoryAnswersRepository } from "test/repositories/in-memory-answers-repository"; */
import { right, TEither } from "@/core/either";
import { Answer } from "../../enterprise/entities/answer";
import { AnswerRepository } from "../repositories/answers-repository";
import { Injectable } from "@nestjs/common";

interface IFetchQuestionAnswersUseCaseRequest {
	questionId: string;
	page: number;
}

type IFetchQuestionAnswersResponse = TEither<
	null,
	{
		answers: Answer[];
	}
>;

@Injectable()
export class FetchQuestionAnswersUseCase {
	constructor(private answerRepository: AnswerRepository) {}

	//o execute recebe os parâmetros q nossos métodos precisam para funcionar
	async execute({
		page,
		questionId,
	}: IFetchQuestionAnswersUseCaseRequest): Promise<IFetchQuestionAnswersResponse> {
		//chamar o método do contrato
		const answers = await this.answerRepository.findManyByQuestionId(
			questionId,
			{ page },
		);

		return right({
			answers,
		});
	}
}
