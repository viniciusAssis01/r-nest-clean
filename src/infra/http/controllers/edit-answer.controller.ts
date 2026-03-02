import { EditAnswerUseCase } from "@/domain/forum/application/use-cases/edit-answer";
import { CurrentUser } from "@/infra/auth/current-user-decorator";
import type { TUserPayload } from "@/infra/auth/jwt.strategy";
import { ZodValidationPipe } from "@/infra/http/pipes/zod-validation-pipe";
import {
	BadRequestException,
	Body,
	Controller,
	HttpCode,
	Param,
	Put,
} from "@nestjs/common";
import { z } from "zod";

const editAnswerBodySchema = z.object({
	content: z.string(),
	attachments: z.array(z.uuid()).default([]),
});
type TEditAnswerBodySchema = z.infer<typeof editAnswerBodySchema>;

const bodyValidationPipe = new ZodValidationPipe(editAnswerBodySchema);

@Controller("/answers/:id")
export class EditAnswerController {
	constructor(private editAnswer: EditAnswerUseCase) {}

	@Put()
	@HttpCode(204)
	async handle(
		@CurrentUser() user: TUserPayload,
		@Body(bodyValidationPipe) body: TEditAnswerBodySchema,
		@Param("id") answerId: string,
	) {
		const { content, attachments } = body;
		const { sub: userId } = user;

		const result = await this.editAnswer.execute({
			content,
			answerId,
			authorId: userId,
			attachmentIds: attachments,
		});

		if (result.isLeft()) {
			throw new BadRequestException();
		}
	}
}
