import { left, right, TEither } from "@/core/either";
import { IAnswerCommentsRepository } from "../repositories/answer-comments-repository";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error.ts";

//precisamos receber os arg necessários para os métodos funcionar.
interface IDeleteAnswerCommentUseCaseProps {
	authorId: string;
	answerCommentId: string;
}
//vai retornar uma string para as tratativas de exceção ou um objeto para sucesso.
type TDeleteAnswerCommentUseCaseResponse = TEither<
	ResourceNotFoundError | NotAllowedError,
	null
>;

export class DeleteAnswerCommentUseCase {
	constructor(private answerCommentsRepository: IAnswerCommentsRepository) {}

	async execute({
		authorId,
		answerCommentId,
	}: IDeleteAnswerCommentUseCaseProps): Promise<TDeleteAnswerCommentUseCaseResponse> {
		const answerComment =
			await this.answerCommentsRepository.findById(answerCommentId);
		if (!answerComment) {
			//throw new Error("Question comment not found.");
			return left(new ResourceNotFoundError());
		}

		if (authorId != answerComment.authorId.toString()) {
			//throw new Error("Not allowed.");
			return left(new NotAllowedError());
		}

		await this.answerCommentsRepository.delete(answerComment);

		return right(null);
	}
}
