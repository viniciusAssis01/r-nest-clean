//Error
export class Left<L, R> {
	constructor(readonly value: L) {
		//aqui na classe do erro, poderiamos trocar o nome do value para reason
		this.value = value;
	}

	isLeft(): this is Left<L, R> {
		return true;
	}
	isRight(): this is Right<L, R> {
		return false;
	}
}

//Success
export class Right<R, L> {
	constructor(readonly value: R) {
		this.value = value;
	}

	isRight(): this is Right<L, R> {
		return true;
	}
	isLeft(): this is Left<L, R> {
		return false;
	}
}

//agora vamos criar uma funções q vao automatizar a criação de novas classes (poderiam ser métodos statics dentro de cada classe, mas vamos usar funções pois é mais rápido e menos código)

export type TEither<L, R> = Left<L, R> | Right<R, L>;

//para usar generics em arrow function
export const left = <L, R>(value: L): TEither<L, R> => {
	//essa função instancia a classe
	return new Left(value);
};

export const right = <L, R>(value: R): TEither<L, R> => {
	//essa função instancia a classe

	return new Right(value);
};
