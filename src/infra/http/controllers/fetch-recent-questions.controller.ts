import { BadRequestException, Controller, Get, Query } from "@nestjs/common";
import { ZodValidationPipe } from "@/infra/http/pipes/zod-validation-pipe";
import { z } from "zod";
import { QuestionPresenter } from "../presenters/question-presenter";
import { FetchRecentQuestionsUseCase } from "@/domain/forum/application/use-cases/fetch-recent-question";

const pageQueryParamSchema = z
	.string()
	.optional()
	.default("1")
	.transform(Number)
	.pipe(z.number().min(1));

type TPageQueryParamSchema = z.infer<typeof pageQueryParamSchema>;

const queryValidationPipe = new ZodValidationPipe(pageQueryParamSchema);

@Controller("/questions")
export class FetchRecentQuestionsController {
	constructor(private FetchRecentQuestions: FetchRecentQuestionsUseCase) {}

	@Get()
	async handle(
		@Query("page", queryValidationPipe) page: TPageQueryParamSchema,
	) {
		const result = await this.FetchRecentQuestions.execute({
			page,
		});

		if (result.isLeft()) {
			throw new BadRequestException();
		}

		const questions = result.value.questions;

		return { questions: questions.map(QuestionPresenter.toHTTP) };
	}
}
