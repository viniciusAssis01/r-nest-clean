//main.ts
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { EnvService } from "./env/env.service";

async function bootstrap() {
	const app = await NestFactory.create(AppModule);

	const envService = app.get(EnvService); //antes esssa era a constante ConfigService

	const port = envService.get("PORT");

	await app.listen(port);
}

bootstrap();
