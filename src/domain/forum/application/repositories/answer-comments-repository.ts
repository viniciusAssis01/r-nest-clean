import { IPaginationParams } from "@/core/repositories/pagination-params";
import { AnswerComment } from "../../enterprise/entities/answer-comment";

export interface IAnswerCommentsRepository {
	create(answerComment: AnswerComment): Promise<void>;

	findById(id: string): Promise<AnswerComment | null>;

	delete(answerComment: AnswerComment): Promise<void>;

	findManyByAnswerId(
		questionId: string,
		params: IPaginationParams
	): Promise<AnswerComment[]>;
	//vai devolver um array de questionComment. e ñ nullo. msm q ele ñ encontre as questionComment vai trazer um array vazio
}
