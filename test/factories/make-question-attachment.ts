import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import {
	QuestionAttachment,
	IQuestionAttachmentProps,
} from "@/domain/forum/enterprise/entities/question-attachment";

export function makeQuestionAttachment(
	override: Partial<IQuestionAttachmentProps> = {},
	id?: UniqueEntityId
) {
	const questionAttachment = QuestionAttachment.create(
		{
			questionId: new UniqueEntityId(),
			attachmentId: new UniqueEntityId(),
			...override,
		},
		id
	);

	return questionAttachment;
}
