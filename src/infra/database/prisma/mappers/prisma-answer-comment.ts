import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { AnswerComment } from "@/domain/forum/enterprise/entities/answer-comment";
import { Comment as PrismaComment, Prisma } from "generated/prisma";

export class PrismaAnswerCommentMapper {
	static toDomain(raw: PrismaComment): AnswerComment {
		if (!raw.answerId) {
			throw new Error("Invalid comment type");
		}

		return AnswerComment.create(
			{
				content: raw.content,
				createdAt: raw.createdAt,
				updatedAt: raw.updatedAt,
				authorId: new UniqueEntityId(raw.authorId),
				answerId: new UniqueEntityId(raw.answerId),
			},
			new UniqueEntityId(raw.id),
		);
	}

	static toPrisma(
		answerComment: AnswerComment,
	): Prisma.CommentUncheckedCreateInput {
		return {
			id: answerComment.id.toString(),
			authorId: answerComment.authorId.toString(),
			answerId: answerComment.answerId.toString(),
			content: answerComment.content,
			createdAt: answerComment.createdAt,
			updatedAt: answerComment.updatedAt,
		};
	}
}
