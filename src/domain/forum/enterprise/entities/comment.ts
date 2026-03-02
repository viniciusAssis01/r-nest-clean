import { Entity } from "@/core/entities/entity";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";

export interface ICommentProps {
	authorId: UniqueEntityId;
	content: string;
	createdAt: Date;
	updatedAt?: Date | null;
}

//essa classe base está estendendo a classe entity e repassando mas o ICommentProps. mas mais para frente ele pode ter mais campos
//ex: qndo usarmos a classe Comments dentro do AnswerComments, além desses campos do ICommentProps, teremos o campo answerId. ou seja, precisamos q o ICommentProps possa ser estendível (q possamos adicionar mais campos nele), baseado aonde estivermos utilizando a classe comments. para isso podemos usar um generics
//assim qndo estendermos a classe Comments () podemos enviar uma nova interfaceDePropriedades > esse generics vai adicionar todas as informações do ICommentProps + as informações dentro de Props
export abstract class Comment<
	Props extends ICommentProps,
> extends Entity<Props> {
	//o generics q passarmos para a classe precisa obrigatoriamente extender o IcommentProps
	get authorId() {
		return this.props.authorId;
	}
	get content() {
		return this.props.content;
	}
	set content(content: string) {
		this.props.content = content;
		this.touch();
	}

	get createdAt() {
		return this.props.createdAt;
	}
	get updatedAt() {
		return this.props.updatedAt;
	}

	private touch() {
		this.props.updatedAt = new Date();
	}
}
