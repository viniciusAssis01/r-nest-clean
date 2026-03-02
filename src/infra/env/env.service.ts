// env.service.ts
import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { TEnv } from "./env";

@Injectable()
export class EnvService {
	constructor(private configService: ConfigService<TEnv, true>) {} //ao passar true no configService, estamos dizendo "essas varaivies ja foram validadas no runtime"; isso permite inferencia de tipos mais precisas
	//vai ter um unico método, q vai receber qual a chave que queremos buscar da variavel ambiente
	get<T extends keyof TEnv>(key: T) {
		// T = Tenv
		return this.configService.get(key, { infer: true }); //aqui no configService.get<T> estamos dizendo q o tipo de retorno depende da chave q eu passei ( ou seja, se Key for "PORT" retorna, por exemplo, number | se, "DATABASE_URL", retorna string)
	}
}
