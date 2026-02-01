import { randomUUID } from "node:crypto";

export class UniqueEntityId {
	private value: string;

	constructor(value?: string) {
		this.value = value ?? randomUUID();
	}
	//como a propriedade value é private, ñ conseguimos acesso direto a essa propriedade. Para conseguirmos acessa-la, vamos criar um accessor ( métodos get para buscar uma propreidade privada)
	toString() {
		return this.value;
	}

	toValue() {
		return this.value;
	}

	//vai fazer a verificação se esse id (parametro) é o msm
	public equals(id: UniqueEntityId) {
		return id.toValue() == this.toValue();
	}
}
