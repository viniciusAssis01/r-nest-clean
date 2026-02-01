import { Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { TEnv } from "../env";
import { JwtStrategy } from "./jwt.strategy";

@Module({
	imports: [
		PassportModule,
		JwtModule.registerAsync({
			inject: [ConfigService], //lista de serviços que serão injetados na configuração desse módulo
			global: true,
			useFactory(config: ConfigService<TEnv, true>) {
				const privateKey = config.get("JWT_PRIVATE_KEY", { infer: true });
				const publicKey = config.get("JWT_PUBLIC_KEY", { infer: true });

				return {
					signOptions: { algorithm: "RS256" }, //descrever o algoritimo jwt q estamos usando
					privateKey: Buffer.from(privateKey, "base64"),
					publicKey: Buffer.from(publicKey, "base64"),
					//como convertermos para base64 ñ podemos passar diretamente a constante q armazena nossa chave. Temos q fazer o decoded de base64. Para isso vamos usar o buffer.from (método que converte o texto em base64 para buffer para o node.   O buffer é uma forma de carregar dados em memoria no node.  (caso queira ver a representação em texto, só usar o toString)
				};
			},
		}),
	],
	providers: [JwtStrategy],
})
export class AuthModule {}
