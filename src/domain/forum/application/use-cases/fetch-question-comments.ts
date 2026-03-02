import { QuestionComment } from "./../../enterprise/entities/question-comment";
import { QuestionCommentsRepository } from "../repositories/question-comments-repository";
import { right, TEither } from "@/core/either";
import { Injectable } from "@nestjs/common";

interface IFetchQuestionCommentsUseCaseRequest {
	questionId: string;
	page: number;
}

type IFetchQuestionCommentsUseCaseResponse = TEither<
	null,
	{
		questionComments: QuestionComment[];
	}
>;

@Injectable()
export class FetchQuestionCommentsUseCase {
	constructor(private questionCommentsRepository: QuestionCommentsRepository) {}

	//o execute recebe os parâmetros q nossos métodos precisam para funcionar
	async execute({
		questionId,
		page,
	}: IFetchQuestionCommentsUseCaseRequest): Promise<IFetchQuestionCommentsUseCaseResponse> {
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
