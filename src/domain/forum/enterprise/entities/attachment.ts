import { Entity } from "@/core/entities/entity";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";

interface IAttachmentProps {
	title: string;
	link: string;
}

export class Attachment extends Entity<IAttachmentProps> {
	//como estamos usando a superclasse Enitity, ñ podemos chamar o constructor.

	get title() {
		return this.props.title;
	}
	get link() {
		return this.props.link;
	}

	static create(props: IAttachmentProps, id?: UniqueEntityId) {
		const attachment = new Attachment(props, id);

		return attachment;
	}
}
