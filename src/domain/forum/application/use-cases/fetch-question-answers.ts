/* import { InMemoryAnswersRepository } from "test/repositories/in-memory-answers-repository"; */
import { right, TEither } from "@/core/either";
import { Answer } from "../../enterprise/entities/answer";
import { IAnswerRepository } from "../repositories/answers-repository";

interface IFetchQuestionAnswersRequest {
	questionId: string;
	page: number;
}

type IFetchQuestionAnswersResponse = TEither<
	null,
	{
		answers: Answer[];
	}
>;

export class FetchQuestionAnswersUseCase {
	constructor(private answerRepository: IAnswerRepository) {}

	//o execute recebe os parâmetros q nossos métodos precisam para funcionar
	async execute({
		page,
		questionId,
	}: IFetchQuestionAnswersRequest): Promise<IFetchQuestionAnswersResponse> {
		//chamar o método do contrato
		const answers = await this.answerRepository.findManyByQuestionId(
			questionId,
			{ page }
		);

		return right({
			answers,
		});
	}
}
