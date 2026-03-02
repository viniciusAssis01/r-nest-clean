import { vi } from "vitest";
import { AggregateRoot } from "../entities/aggregate-root";
import { UniqueEntityId } from "../entities/unique-entity-id";
import { DomainEvent } from "./domain-event";
import { DomainEvents } from "./domain-events";

//essa classe representa o evento (q é um obj) adicionado naquela lista/array (estrutura pub/sub) q vimos no diagrama

//identifica qndo o evento no customAggregate foi criado.
class CustomAggregateCreated implements DomainEvent {
	public occurredAt: Date; //se passarmos essa propriedade como parametro do constructor, ao instanciar essa classe ela vai solicitar esse argumento. como queremos q seja preechido automaticamente, vamos iniciar com o valor new Date.
	//nosso constructor vai receber a entidade em q o evento ocorre. pode receber tudo q quisermos anotar (naquele obj, q é adiciona no array pub/sub do diagrama q vimos)
	constructor(private aggregate: CustomAggregate) {
		this.aggregate = aggregate;
		this.occurredAt = new Date();
	}
	getAggregateId(): UniqueEntityId {
		return this.aggregate.id;
	}
}

//essa classe registra q um evento aconteceu.
//pense q essa classe é uma entidade da nossa app.
//pense q essa é a classe resposta > qndo uma resposta for criada, vamos adicionar um domain event na lista (naquela estrutura de dado pub/sub q vimos no diagrama. Essa classe é uma representação de cada objeto dentro dessa lista.), passando a classe acima q identifica o evento
class CustomAggregate extends AggregateRoot<any> {
	static create() {
		const aggregate = new CustomAggregate(null);
		//precisamos passar para o addDomainEvent, um evento de dominio. ou seja, todo evento q vai ocorrer na nossa app (q queremos q dispare alguma outra coisa em algum subdominio), ele tbm precisa ser representado por uma classe
		aggregate.addDomainEvent(new CustomAggregateCreated(aggregate));

		return aggregate;
	}
}

describe("domain events", () => {
	//deve ser possivel disparar e ouvir eventos.
	it("should be able to dispatch and listen to events", () => {
		//efeito cascata

		const callbackSpy = vi.fn();

		//---esse método register registra um subscriber (EX: ouvindo o evento de resposta criada)
		//---a gente poe isso no subdominio q vai ser executado, ao criar o aggregate root) - no caso, no subdominio notificação. (assim os 2 dominios vao se conversar msm ñ precisando importar qlq coisa do outro)
		// 1ºarg é o evento q vai ser disparado (acho q na outra entidade relacionada ao aggregate).
		// como 2ºarg, ele recebe qual evento queremos ouvir (o evento é representado por uma classe. o evento é um obj naquela estrutura de dados pub/sub [q é um array] - é um array de objetos, e obj sao os eventos)
		//vamos usar o nome da classe como o nome do evento.
		DomainEvents.register(callbackSpy, CustomAggregateCreated.name);
		//spy é um um sufixo usado para descrever uma função q retorna inf se ela foi chamada/executada ou nao. vem da lib vitest

		//--- estou criando uma resposta, porem sem salvar no DB
		//---a gente poe no aggregate root (assim os 2 dominios vao se conversar msm ñ precisando importar qlq coisa do outro)
		//agora q ja estamos ouvindo esse evento, vamos criar uma instancia desse custonAggregate (q representa uma entidade da nossa app)
		const aggregate = CustomAggregate.create();

		//---estou assegurando q o evento foi criado, porem ñ foi disparado
		//esperamos q nessa lista, tenha um evento (objeto)
		expect(aggregate.domainEvents).toHaveLength(1);

		//---estou salvando (como exe) a "resposta criada" no DB e assim disparando o evento (passado como 1ºarg do DomainEvents.register)
		//---a gente poe no aggregate root (assim os 2 dominios vao se conversar msm ñ precisando importar qlq coisa do outro)
		//criar o aggregado e cadastrar esse evento na lista de eventos, não dispara o evento. pois ele ainda ñ está pronto para o disparo. é o DB q vai falar se o evento está pronto para o disparo. como o DB vai fazer isso? o repositório q lida com DB vai chamar o DomainEvents.dispatchEventsForAggregate, passando como arg o id do aggregado. nisso vai disparar a classe q representa o evento
		DomainEvents.dispatchEventsForAggregate(aggregate.id);
		//se comentarmos essa linha acima, ñ vai mostrar o console.log
		//no momento que o DB chamar a linha acima, vai disparar os evento (1ºarg de DomainEvents.register)

		//---o subscriber ouve o evento e faz o q precisa ser feito com o dado.
		expect(callbackSpy).toHaveBeenCalled();
		expect(aggregate.domainEvents).toHaveLength(0);
	});
});
