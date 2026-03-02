import {
	BadRequestException,
	Body,
	Controller,
	Param,
	Post,
} from "@nestjs/common";
import { CurrentUser } from "@/infra/auth/current-user-decorator";
import type { TUserPayload } from "@/infra/auth/jwt.strategy";
import { ZodValidationPipe } from "@/infra/http/pipes/zod-validation-pipe";
import { z } from "zod";
import { AnswerQuestionUseCase } from "@/domain/forum/application/use-cases/answer-question";

const answerQuestionBodySchema = z.object({
	content: z.string(),
	attachments: z.array(z.uuid()),
});
type TAnswerQuestionBodySchema = z.infer<typeof answerQuestionBodySchema>;

const bodyValidationPipe = new ZodValidationPipe(answerQuestionBodySchema);

@Controller("/questions/:questionId/answers")
export class AnswerQuestionController {
	constructor(private answerQuestion: AnswerQuestionUseCase) {}

	@Post()
	async handle(
		@Body(bodyValidationPipe) body: TAnswerQuestionBodySchema,
		@CurrentUser() user: TUserPayload,
		@Param("questionId") questionId: string,
	) {
		const { content, attachments } = body;
		const { sub: userId } = user;

		const result = await this.answerQuestion.execute({
			content,
			questionId,
			authorId: userId,
			attachmentsIds: attachments,
		});

		if (result.isLeft()) {
			throw new BadRequestException();
		}
	}
}
