import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { JwtStrategy } from "./jwt.strategy";
import { APP_GUARD } from "@nestjs/core";
import { JwtAuthGuard } from "./jwt-auth.guard";
import { EnvService } from "../env/env.service";
import { EnvModule } from "../env/env.module";

@Module({
	imports: [
		PassportModule,
		JwtModule.registerAsync({
			imports: [EnvModule],
			inject: [EnvService], //lista de serviços que serão injetados na configuração desse módulo
			global: true,
			useFactory(env: EnvService) {
				const privateKey = env.get("JWT_PRIVATE_KEY");
				const publicKey = env.get("JWT_PUBLIC_KEY");

				return {
					signOptions: { algorithm: "RS256" }, //descrever o algoritimo jwt q estamos usando
					privateKey: Buffer.from(privateKey, "base64"),
					publicKey: Buffer.from(publicKey, "base64"),
					//como convertermos para base64 ñ podemos passar diretamente a constante q armazena nossa chave. Temos q fazer o decoded de base64. Para isso vamos usar o buffer.from (método que converte o texto em base64 para buffer para o node.   O buffer é uma forma de carregar dados em memoria no node.  (caso queira ver a representação em texto, só usar o toString)
				};
			},
		}),
	],
	providers: [
		EnvService,
		JwtStrategy,
		{
			provide: APP_GUARD,
			useClass: JwtAuthGuard,
		},
	],
})
export class AuthModule {}
