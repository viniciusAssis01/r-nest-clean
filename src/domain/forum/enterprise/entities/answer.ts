import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { Optional } from "@/core/types/optional";
import { AnswerAttachmentList } from "./answer-attachment-list";
import { AggregateRoot } from "@/core/entities/aggregate-root";
import { AnswerCreatedEvent } from "../events/answer-created-event";

export interface IAnswerProps {
	authorId: UniqueEntityId;
	questionId: UniqueEntityId;
	content: string;
	attachments: AnswerAttachmentList;
	createdAt: Date;
	updatedAt?: Date | null;
}

//declaramos q a superclasse vai instanciar as propriedades da subclasse automaticamente. mas cade as propriedades da subclasse ja q ñ tem o constructor? estamos extendendo da superclasse Entity, passando o generics IAnswerProps. Então as propriedades descritas no generics, vao ser as nossas propriedades de classe.
export class Answer extends AggregateRoot<IAnswerProps> {
	get authorId() {
		return this.props.authorId;
	}
	get questionId() {
		return this.props.questionId;
	}

	get content() {
		return this.props.content;
	}
	set content(content: string) {
		this.props.content = content;
		this.touch();
	}

	get attachments() {
		return this.props.attachments;
	}
	set attachments(attachments: AnswerAttachmentList) {
		this.props.attachments = attachments;
		this.touch();
	}

	get createdAt() {
		return this.props.createdAt;
	}
	get updatedAt() {
		return this.props.updatedAt;
	}

	get excerpt() {
		return this.content.substring(0, 120).trimEnd().concat("...");
	}

	private touch() {
		this.props.updatedAt = new Date();
	}

	static create(
		props: Optional<IAnswerProps, "createdAt" | "attachments">,
		id?: UniqueEntityId,
	) {
		//o constructor da superclasse está protegido, ñ estamos executando o constructor na subclasse. Como estamos dentro da subclasse, podemos usar o new para instanciar-la (chamar o constructor da superclasse)
		//queremos pegar alguns campos das props e preecher automaticamente, então vamos usar o spread operator e assim reatribuindo os valores dos campos desejados
		const answer = new Answer(
			{
				...props,
				createdAt: props.createdAt ?? new Date(),
				attachments: props.attachments ?? new AnswerAttachmentList(),
			},
			id,
		);

		//esse método create é para criar uma referencia para uma answer já existente ou realmente criar uma answer. Só saberemos se a answer foi criada msm se o "parametro" id vier vazio.então:
		const isNewAnswer = !id;

		if (isNewAnswer) {
			//assim o if fica mais semântico.
			answer.addDomainEvent(new AnswerCreatedEvent(answer));
		}

		return answer;
	}
}
