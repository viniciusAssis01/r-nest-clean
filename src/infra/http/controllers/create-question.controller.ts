import { Body, Controller, Post, UseGuards, UsePipes } from "@nestjs/common";
import { CurrentUser } from "@/infra/auth/current-user-decorator";
import { JwtAuthGuard } from "@/infra/auth/jwt-auth.guard";
import type { TUserPayload } from "@/infra/auth/jwt.strategy";
import { ZodValidationPipe } from "@/infra/http/pipes/zod-validation-pipe";
import { z } from "zod";
import { CreateQuestionUseCase } from "@/domain/forum/application/use-cases/create-question";

const createQuestionBodySchema = z.object({
	title: z.string(),
	content: z.string(),
});
type TCreateQuestionBodySchema = z.infer<typeof createQuestionBodySchema>;

const bodyValidationPipe = new ZodValidationPipe(createQuestionBodySchema);

@Controller("/questions")
@UseGuards(JwtAuthGuard)
export class CreateQuestionController {
	constructor(private createQuestion: CreateQuestionUseCase) {}

	@Post()
	//@UsePipes(new ZodValidationPipe(createQuestionBodySchema))
	async handle(
		@CurrentUser() user: TUserPayload,
		@Body(bodyValidationPipe)
		body: TCreateQuestionBodySchema,
	) {
		const { content, title } = body;
		const { sub: userId } = user; //nomeei o sub para userId. é a msm coisa q fazer const userId = user.sub

		await this.createQuestion.execute({
			title,
			content,
			authorId: userId,
			attachmentsIds: [],
		});
	}
}
