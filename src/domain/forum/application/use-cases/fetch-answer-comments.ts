import { right, TEither } from "@/core/either";
import { AnswerComment } from "../../enterprise/entities/answer-comment";
import { AnswerCommentsRepository } from "../repositories/answer-comments-repository";
import { Injectable } from "@nestjs/common";

interface IFetchAnswerCommentsRequest {
	answerId: string;
	page: number;
}

type IFetchAnswerCommentsResponse = TEither<
	null,
	{
		answerComments: AnswerComment[];
	}
>;

@Injectable()
export class FetchAnswerCommentsUseCase {
	constructor(private answerCommentsRepository: AnswerCommentsRepository) {}

	//o execute recebe os parâmetros q nossos métodos precisam para funcionar
	async execute({
		answerId,
		page,
	}: IFetchAnswerCommentsRequest): Promise<IFetchAnswerCommentsResponse> {
		//chamar o método do contrato
		const answerComments =
			await this.answerCommentsRepository.findManyByAnswerId(answerId, {
				page,
			});

		return right({
			answerComments,
		});
	}
}
