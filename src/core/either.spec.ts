import { left, right, TEither } from "./either";

function doSomething(shouldSuccess: boolean): TEither<string, number> {
	if (shouldSuccess) {
		return right(10);
	} else {
		return left("error");
	}
}

test("success result", () => {
	const result = doSomething(true); //essa variável deve retornar uma string "success"
	/* expect(successResult.value).toEqual("success"); //ao rodar o teste vai passar pois estamos para successResult.value */

	if (result.isRight()) {
		console.log(result.value);
	}
	//para saber se foi sucesso ou erro sem acessar o value? poderíamos fazer um if
	//if(successResult instanceof Righ){}

	//chamando o método isRight(), conseguimos saber se a resposta de uma função é um sucesso ou nao
	expect(result.isRight()).toEqual(true);
	expect(result.isLeft()).toEqual(false);
});

test("error result", () => {
	const result = doSomething(false);

	expect(result.isLeft()).toEqual(true);
	expect(result.isRight()).toEqual(false);
});
