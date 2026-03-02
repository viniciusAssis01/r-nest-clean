import { Question } from "./../../enterprise/entities/question";
import { AnswerRepository } from "@/domain/forum/application/repositories/answers-repository";
import { QuestionsRepository } from "../repositories/questions-repository";
import { left, right, TEither } from "@/core/either";
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error.ts";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { Injectable } from "@nestjs/common";

interface IChooseQuestionBestAnswerUseCaseProps {
	authorId: string;
	answerId: string;
}

type IChooseQuestionBestAnswerUseCaseResponse = TEither<
	ResourceNotFoundError | NotAllowedError,
	{
		question: Question;
	}
>;

//esse caso de uso precisa ter acesso tanto ao answerRepository qnto questionRepository (possui 2 dependências) - precisa do questionRepository pq queremos retornar a questão
@Injectable()
export class ChooseQuestionBestAnswerUseCase {
	constructor(
		private answerRepository: AnswerRepository,
		private questionRepository: QuestionsRepository,
	) {}

	async execute({
		authorId,
		answerId,
	}: IChooseQuestionBestAnswerUseCaseProps): Promise<IChooseQuestionBestAnswerUseCaseResponse> {
		const answer = await this.answerRepository.findById(answerId);
		if (!answer) {
			//throw new Error("answer not found.");
			return left(new ResourceNotFoundError());
		}
		//veja q buscamos a questão através de um campo do answer q se relaciona com a questão (através da resposta q se relaciona com a questão)
		const question = await this.questionRepository.findById(
			answer.questionId.toString(),
		);

		if (!question) {
			//throw new Error("question not found.");
			return left(new ResourceNotFoundError());
		}

		if (authorId != question.authorId.toString()) {
			//throw new Error("Not allowed.");
			return left(new NotAllowedError());
		}

		//caso passe por todas essas verificações, vamos sobrescrever/setar o campo bestAnswerId (da entidade question) como sendo o id dessa answer
		question.bestAnswerId = answer.id;
		//salvar essa alteração do campo bestAnswerId no repository.
		this.questionRepository.save(question);

		return right({
			question,
		});
	}
}
