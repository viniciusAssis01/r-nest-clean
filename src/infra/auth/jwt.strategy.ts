import { z } from "zod";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { TEnv } from "../env";
import { Injectable } from "@nestjs/common";

const tokenPayloadSchema = z.object({
	sub: z.uuid(),
});

export type TUserPayload = z.infer<typeof tokenPayloadSchema>;

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
	constructor(config: ConfigService<TEnv, true>) {
		const publicKey = config.get("JWT_PUBLIC_KEY", { infer: true }); //nossa variavel ambiente está no formato base64

		//o super chama o contructor da classe extendida PassportStrategy
		super({
			jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), //essa linha fala da onde estamos pegando o token, q é do header da requisição
			secretOrKey: Buffer.from(publicKey, "base64"), //como nossa variavel ambiente está em base64 precisamos fazer a decodificação
			algorithms: ["RS256"], //descrever o algoritimo do nosso jwt q estamos utilizando.
		});
	}

	async validate(payload: TUserPayload) {
		return tokenPayloadSchema.parse(payload);
	}
}
