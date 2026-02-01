import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { Entity } from "@/core/entities/entity";

export interface IAnswerAttachmentProps {
	answerId: UniqueEntityId;
	attachmentId: UniqueEntityId;
}

//se ñ virar uma tabela no DB a gente ñ precisa estender.
export class AnswerAttachment extends Entity<IAnswerAttachmentProps> {
	get answerId() {
		return this.props.answerId;
	}
	get attachmentId() {
		return this.props.attachmentId;
	}

	static create(props: IAnswerAttachmentProps, id?: UniqueEntityId) {
		const answerAttachment = new AnswerAttachment(props, id);

		return answerAttachment;
	}
}
