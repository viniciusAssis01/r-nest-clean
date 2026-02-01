import { Encrypter } from "@/domain/forum/application/cryptography/encrypter";
import { Module } from "@nestjs/common";
import { JwtEncrypter } from "./jwt-encrypter";
import { BcryptHasher } from "./bcrypt-hasher";
import { HashComparer } from "@/domain/forum/application/cryptography/hash-comparer";
import { HashGenerator } from "@/domain/forum/application/cryptography/hash-generator";

@Module({
	providers: [
		//abaixo estamos dizendo: "toda vez q tivermos uma classe q implemente/tem dependencia do Encrypter, vamos usar a classe JwtEncrypter"
		{ provide: Encrypter, useClass: JwtEncrypter },
		{ provide: HashComparer, useClass: BcryptHasher },
		{ provide: HashGenerator, useClass: BcryptHasher },
	],
	//todos modulos q importarem este modulo, terao acesso aos seguintes classes
	exports: [Encrypter, HashComparer, HashGenerator],
})
export class CryptographyModule {}
