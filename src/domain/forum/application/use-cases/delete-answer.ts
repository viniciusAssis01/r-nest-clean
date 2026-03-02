import { left, right, TEither } from "@/core/either";
import { AnswerRepository } from "@/domain/forum/application/repositories/answers-repository";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error.ts";
import { Injectable } from "@nestjs/common";

interface IDeleteAnswerUseCaseProps {
	authorId: string;
	answerId: string;
}

type IDeleteAnswerUseCaseResponse = TEither<
	ResourceNotFoundError | NotAllowedError,
	null
>;

@Injectable()
export class DeleteAnswerUseCase {
	constructor(private answerRepository: AnswerRepository) {}

	async execute({
		authorId,
		answerId,
	}: IDeleteAnswerUseCaseProps): Promise<IDeleteAnswerUseCaseResponse> {
		const answer = await this.answerRepository.findById(answerId);

		if (!answer) {
			//throw new Error("answer not found.");
			return left(new ResourceNotFoundError());
		}

		if (authorId != answer.authorId.toString()) {
			//throw new Error("Not allowed.");
			return left(new NotAllowedError());
		}

		await this.answerRepository.delete(answer);

		return right(null);
	}
}
