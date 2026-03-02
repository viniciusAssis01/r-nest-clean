import { IPaginationParams } from "@/core/repositories/pagination-params";
import { QuestionComment } from "../../enterprise/entities/question-comment";

export abstract class QuestionCommentsRepository {
	abstract findById(id: string): Promise<QuestionComment | null>;

	abstract findManyByQuestionId(
		questionId: string,
		params: IPaginationParams,
	): Promise<QuestionComment[]>;
	//vai devolver um array de questionComment. e ñ nullo. msm q ele ñ encontre as questionComment vai trazer um array vazio

	abstract create(questionComment: QuestionComment): Promise<void>;
	abstract delete(questionComment: QuestionComment): Promise<void>;
}
