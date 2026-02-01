import { Entity } from "@/core/entities/entity";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";

interface IInstructorProps {
	name: string;
}

export class Instructor extends Entity<IInstructorProps> {
	/* constructor(public props: IInstructorProps, id?: string) {
		super(props, id);
		//this.id = id ?? randomUUID();
		//this.props.name = props.name;
	} */

	//se fosse o constructor receberíamos as props e o id como parâmetro.
	static create(props: IInstructorProps, id?: UniqueEntityId) {
		//o constructor da superclasse está protegido, ñ estamos executando o constructor na subclasse. Como estamos dentro da subclasse, podemos usar o new para instanciar-la (chamar o constructor da superclasse)
		//queremos pegar alguns campos das props e preecher automaticamente, então vamos usar o spread operator e assim reatribuindo os valores dos campos desejados
		const instructor = new Instructor(props, id);

		return instructor;
	}
}
