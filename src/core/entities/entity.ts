import { UniqueEntityId } from "./unique-entity-id";

export abstract class Entity<Props> {
	private _id: UniqueEntityId;

	protected props: Props;

	get id() {
		return this._id;
	}

	//vamos proteger o constructor, para q ele possa ser chamado somente por essa própria classe ou subclasses.
	protected constructor(props: Props, id?: UniqueEntityId) {
		this.props = props;
		this._id = id ?? new UniqueEntityId();
	}

	//vai fazer a verificação se essa entidade é igual a q está recebendo por parametro
	public equals(entity: Entity<unknown>) {
		if (entity == this) {
			return true;
		}

		if (entity.id == this._id) {
			return true;
		}

		return false;
	}
}
