import { Uploader } from "@/domain/forum/application/storage/uploader";
import { Module } from "@nestjs/common";
import { R2Storage } from "./r2-storage";
import { EnvModule } from "../env/env.module";

@Module({
	imports: [EnvModule], //pois o envModule é quem expõe (export) o envService. e o R2Storage usa o EnvService
	providers: [{ provide: Uploader, useClass: R2Storage }],
	//todos modulos q importarem este modulo, terao acesso aos seguintes classes
	exports: [Uploader],
})
export class StorageModule {}
