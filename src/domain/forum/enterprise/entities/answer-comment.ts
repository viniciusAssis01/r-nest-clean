import { Entity } from "@/core/entities/entity";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { Optional } from "@/core/types/optional";
import { Comment, ICommentProps } from "./comment";

export interface IAnswerCommentProps extends ICommentProps {
	answerId: UniqueEntityId;
}

export class AnswerComment extends Comment<IAnswerCommentProps> {
	get anwserId() {
		return this.props.answerId;
	}
	static create(
		props: Optional<IAnswerCommentProps, "createdAt">,
		id?: UniqueEntityId
	) {
		const answerComments = new AnswerComment(
			{ ...props, createdAt: props.createdAt ?? new Date() },
			id
		);

		return answerComments;
	}
}
