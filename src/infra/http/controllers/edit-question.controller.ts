import {
	BadRequestException,
	Body,
	Controller,
	HttpCode,
	Param,
	Post,
	Put,
} from "@nestjs/common";
import { CurrentUser } from "@/infra/auth/current-user-decorator";
import type { TUserPayload } from "@/infra/auth/jwt.strategy";
import { ZodValidationPipe } from "@/infra/http/pipes/zod-validation-pipe";
import { z } from "zod";
import { EditQuestionUseCase } from "@/domain/forum/application/use-cases/edit-question";

const editQuestionBodySchema = z.object({
	title: z.string(),
	content: z.string(),
	attachments: z.array(z.uuid()),
});
type TEditQuestionBodySchema = z.infer<typeof editQuestionBodySchema>;

const bodyValidationPipe = new ZodValidationPipe(editQuestionBodySchema);

@Controller("/questions/:id")
export class EditQuestionController {
	constructor(private editQuestion: EditQuestionUseCase) {}

	@Put()
	@HttpCode(204) //status code 204 é qndo ñ retornar nada | 200 retorna algo.
	async handle(
		@CurrentUser() user: TUserPayload,
		@Body(bodyValidationPipe)
		body: TEditQuestionBodySchema,
		@Param("id") questionId: string,
	) {
		const { content, title, attachments } = body;
		const { sub: userId } = user;

		const result = await this.editQuestion.execute({
			title,
			content,
			authorId: userId,
			attachmentIds: attachments,
			questionId,
		});

		if (result.isLeft()) {
			throw new BadRequestException();
		}
	}
}
