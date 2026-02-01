import { IPaginationParams } from "@/core/repositories/pagination-params";
import { QuestionComment } from "../../enterprise/entities/question-comment";

export interface IQuestionCommentsRepository {
	create(questionComment: QuestionComment): Promise<void>;

	findById(id: string): Promise<QuestionComment | null>;

	delete(questionComment: QuestionComment): Promise<void>;

	findManyByQuestionId(
		questionId: string,
		params: IPaginationParams
	): Promise<QuestionComment[]>;
	//vai devolver um array de questionComment. e ñ nullo. msm q ele ñ encontre as questionComment vai trazer um array vazio
}
