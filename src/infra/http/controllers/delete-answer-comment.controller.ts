import {
	BadRequestException,
	Controller,
	Delete,
	HttpCode,
	Param,
} from "@nestjs/common";
import { CurrentUser } from "@/infra/auth/current-user-decorator";
import type { TUserPayload } from "@/infra/auth/jwt.strategy";
import { DeleteAnswerCommentUseCase } from "@/domain/forum/application/use-cases/delete-answer-comment";

@Controller("/answers/comments/:id")
export class DeleteAnswerCommentController {
	constructor(private deleteAnswerComment: DeleteAnswerCommentUseCase) {}

	@Delete()
	@HttpCode(204)
	async handle(
		@CurrentUser() user: TUserPayload,
		@Param("id") answerCommentId: string,
	) {
		const { sub: userId } = user;

		try {
			const result = await this.deleteAnswerComment.execute({
				answerCommentId,
				authorId: userId,
			});

			if (result.isLeft()) {
				console.log(result.value);
				throw new BadRequestException();
			}
		} catch (error) {
			console.log(error);
		}
	}
}
