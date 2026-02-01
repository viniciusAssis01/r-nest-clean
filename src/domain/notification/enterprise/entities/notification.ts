import { Entity } from "@/core/entities/entity";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { Optional } from "@/core/types/optional";

export interface INotificationProps {
	//propriedade q vamos colocar dentro da nossa notificação: a notificação vai ter um titulo - um conteúdo - a data de criação - a data em q foi lido (opcional) - para quem essa notificação foi enviada (ñ vamos usar a nomenclatura de userID e sim destinatarioId)
	recipientId: UniqueEntityId;
	title: string;
	content: string;
	createdAt: Date;
	readAt?: Date;
}

export class Notification extends Entity<INotificationProps> {
	//como estamos estendendo de Entity, ñ precisamos declarar o constructor
	//lembrando q na entity as propriedades sao privadas, logo ñ temos acesso direto as propriedades. para acessa-las indiretamente, vamos criar métodos getters.

	get recipientId() {
		return this.props.recipientId;
	}
	get title() {
		return this.props.title;
	}
	get content() {
		return this.props.content;
	}
	get createdAt() {
		return this.props.createdAt;
	}
	get readAt() {
		return this.props.readAt;
	}

	read() {
		this.props.readAt = new Date();
	}

	//criar o método estático  para criar uma notificação, vamos receber as props. mas como temos alguns campos q vai ser preenchidos automaticamente, vamos usar o Optional, para descrever isso
	//receber o id é opcional, pois pode ser q estejamos criando uam referencia para uma notificação ja existente no sistema.
	static create(
		props: Optional<INotificationProps, "createdAt">,
		id?: UniqueEntityId
	) {
		const notification = new Notification(
			//veja q como falamos q o campo createdAt vai ser opcional, temos q passar um valor padrão para ele. pois ele só é opcional no método de criação, mas a entidade exige q esse campo seja preenchido.
			{ ...props, createdAt: props.createdAt ?? new Date() },
			id
		);

		return notification;
	}
}
