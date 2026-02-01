import { IPaginationParams } from "@/core/repositories/pagination-params";
import { IAnswerRepository } from "@/domain/forum/application/repositories/answers-repository";
import { Answer } from "@/domain/forum/enterprise/entities/answer";
import { Injectable } from "@nestjs/common";

@Injectable()
export class PrismaAnswerRepository implements IAnswerRepository {
	create(answer: Answer): Promise<void> {
		throw new Error("Method not implemented.");
	}
	findById(id: string): Promise<Answer | null> {
		throw new Error("Method not implemented.");
	}
	delete(answer: Answer): Promise<void> {
		throw new Error("Method not implemented.");
	}
	save(answer: Answer): Promise<void> {
		throw new Error("Method not implemented.");
	}
	findManyByQuestionId(
		questionId: string,
		params: IPaginationParams,
	): Promise<Answer[]> {
		throw new Error("Method not implemented.");
	}
}
