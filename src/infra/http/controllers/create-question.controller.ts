import { BadRequestException, Body, Controller, Post } from "@nestjs/common";
import { CurrentUser } from "@/infra/auth/current-user-decorator";
import type { TUserPayload } from "@/infra/auth/jwt.strategy";
import { ZodValidationPipe } from "@/infra/http/pipes/zod-validation-pipe";
import { z } from "zod";
import { CreateQuestionUseCase } from "@/domain/forum/application/use-cases/create-question";

const createQuestionBodySchema = z.object({
	title: z.string(),
	content: z.string(),
	attachments: z.array(z.uuid()),
});
type TCreateQuestionBodySchema = z.infer<typeof createQuestionBodySchema>;

const bodyValidationPipe = new ZodValidationPipe(createQuestionBodySchema);

@Controller("/questions")
export class CreateQuestionController {
	constructor(private createQuestion: CreateQuestionUseCase) {}

	@Post()
	//@UsePipes(new ZodValidationPipe(createQuestionBodySchema))
	async handle(
		@CurrentUser() user: TUserPayload,
		@Body(bodyValidationPipe)
		body: TCreateQuestionBodySchema,
	) {
		const { content, title, attachments } = body;
		const { sub: userId } = user; //nomeei o sub para userId. é a msm coisa q fazer const userId = user.sub

		//console.log(attachments);

		const result = await this.createQuestion.execute({
			title,
			content,
			authorId: userId,
			attachmentsIds: attachments,
		});

		if (result.isLeft()) {
			throw new BadRequestException();
		}
	}
}
