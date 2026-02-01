import { QuestionComment } from "./../../enterprise/entities/question-comment";
import { IQuestionCommentsRepository } from "../repositories/question-comments-repository";
import { right, TEither } from "@/core/either";

interface IFetchQuestionCommentsRequest {
	questionId: string;
	page: number;
}

type IFetchQuestionCommentsResponse = TEither<
	null,
	{
		questionComments: QuestionComment[];
	}
>;

export class FetchQuestionCommentsUseCase {
	constructor(
		private questionCommentsRepository: IQuestionCommentsRepository
	) {}

	//o execute recebe os parâmetros q nossos métodos precisam para funcionar
	async execute({
		questionId,
		page,
	}: IFetchQuestionCommentsRequest): Promise<IFetchQuestionCommentsResponse> {
		//chamar o método do contrato
		const questionComments =
			await this.questionCommentsRepository.findManyByQuestionId(questionId, {
				page,
			});

		return right({
			questionComments,
		});
	}
}
