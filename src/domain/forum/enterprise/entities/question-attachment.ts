import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { Entity } from "@/core/entities/entity";

export interface IQuestionAttachmentProps {
	questionId: UniqueEntityId;
	attachmentId: UniqueEntityId;
}

//se ñ virar uma tabela no DB a gente ñ precisa estender.
export class QuestionAttachment extends Entity<IQuestionAttachmentProps> {
	get questionId() {
		return this.props.questionId;
	}
	get attachmentId() {
		return this.props.attachmentId;
	}

	static create(props: IQuestionAttachmentProps, id?: UniqueEntityId) {
		const questionAttachment = new QuestionAttachment(props, id);

		return questionAttachment;
	}
}
