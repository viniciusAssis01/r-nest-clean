import { AggregateRoot } from "@/core/entities/aggregate-root";
import { Slug } from "./value-objects/slug";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { Optional } from "@/core/types/optional";
import dayjs from "dayjs";
import { QuestionAttachmentList } from "./question-attachment-list";
import { QuestionBestAnswerChosenEvent } from "../events/question-best-answer-chosen-event";

//nos parâmetros do constructor, vamos pegar os campos q ñ sao opcionais e colocar numa interface
export interface IQuestionProps {
	authorId: UniqueEntityId;
	bestAnswerId?: UniqueEntityId | null;
	title: string;
	content: string;
	slug: Slug;
	attachments: QuestionAttachmentList;
	createdAt: Date;
	updatedAt?: Date | null;
}

export class Question extends AggregateRoot<IQuestionProps> {
	/* public id: string;
	public title: string;
	public content: string;
	public authorId: string;
	public slug: Slug; 
	
	constructor(public props: IQuestionProps, id?: string) {
		super(props, id);
		//this.id = id ?? randomUUID();
		// 	this.props.title = props.title;
		// this.props.content = props.content;
		// this.props.authorId = props.authorId;
		// this.props.slug = props.slug;
	} */
	get authorId() {
		return this.props.authorId;
	}
	get bestAnswerId() {
		return this.props.bestAnswerId;
	}
	get title() {
		return this.props.title;
	}
	get content() {
		return this.props.content;
	}
	get slug() {
		return this.props.slug;
	}
	get attachments() {
		return this.props.attachments;
	}
	get createdAt() {
		return this.props.createdAt;
	}
	get updatedAt() {
		return this.props.updatedAt;
	}
	get isNew(): boolean {
		return dayjs().diff(this.createdAt, "days") <= 3;
	}
	get excerpt() {
		return this.content.substring(0, 120).trimEnd().concat("...");
	}
	private touch() {
		this.props.updatedAt = new Date();
	}
	set title(title: string) {
		this.props.title = title;
		//qndo atualiza o titulo ja atualiza o slug
		this.props.slug = Slug.createFromText(title);
		this.touch();
	}
	set content(content: string) {
		this.props.content = content;
		this.touch();
	}
	set bestAnswerId(bestAnswerId: UniqueEntityId | undefined | null) {
		if (bestAnswerId === undefined || bestAnswerId === null) {
			return;
		}
		//se essa question ja tinha uma melhor resposta (ou seja, o campo bestAnswerId ñ era vazio). E tbm se ele for diferente do bestAnswerId props, ai sim vamos disparar o evento.
		//resumindo:se o bestAnswerId for undefined (ñ existir) OU  for diferente do id q estamos recebendo, ai sim vamos disparar o evento.
		if (
			this.props.bestAnswerId === undefined ||
			this.props.bestAnswerId === null ||
			!this.props.bestAnswerId.equals(bestAnswerId)
		) {
			//esse método addDomainEvent é herdado da superclasse AggregateRoot
			this.addDomainEvent(
				new QuestionBestAnswerChosenEvent(this, bestAnswerId),
			);
		}
		//caso ñ fizessemos esse teste de diferença, o evento seria disparado  com o msm id da melhor resposta, ñ faz sentido disparar uma notificação novamente.
		/* if (bestAnswerId && bestAnswerId != this.props.bestAnswerId) {
			this.addDomainEvent(
				new QuestionBestAnswerChosenEvent(this, bestAnswerId)
			);
		} */
		this.props.bestAnswerId = bestAnswerId;
		this.touch();
	}
	set attachments(attachments: QuestionAttachmentList) {
		this.props.attachments = attachments;
		this.touch();
	}

	//se fosse o constructor receberíamos as props e o id como parâmetro.
	static create(
		props: Optional<IQuestionProps, "createdAt" | "slug" | "attachments">,
		//agora o slug ñ é obrigatório na hora de criarmos uma question. podendo ser gerado de forma automatica pelo nosso sistema
		id?: UniqueEntityId,
	) {
		//o constructor da superclasse está protegido, ñ estamos executando o constructor na subclasse. Como estamos dentro da subclasse, podemos usar o new para instanciar-la (chamar o constructor da superclasse)
		//queremos pegar alguns campos das props e preecher automaticamente, então vamos usar o spread operator e assim reatribuindo os valores dos campos desejados
		const question = new Question(
			{
				...props,
				createdAt: props.createdAt ?? new Date(),
				slug: props.slug ?? Slug.createFromText(props.title),
				attachments: props.attachments ?? new QuestionAttachmentList(),
			},
			id,
		);

		return question;
	}
}
