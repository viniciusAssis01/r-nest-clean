import { IPaginationParams } from "@/core/repositories/pagination-params";
import { AnswerComment } from "../../enterprise/entities/answer-comment";

export abstract class AnswerCommentsRepository {
	abstract findById(id: string): Promise<AnswerComment | null>;

	abstract findManyByAnswerId(
		answerId: string,
		params: IPaginationParams,
	): Promise<AnswerComment[]>;
	//vai devolver um array de questionComment. e ñ nullo. msm q ele ñ encontre as questionComment vai trazer um array vazio

	abstract create(answerComment: AnswerComment): Promise<void>;
	abstract delete(answerComment: AnswerComment): Promise<void>;
}
