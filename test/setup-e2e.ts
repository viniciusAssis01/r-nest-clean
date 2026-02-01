import "dotenv/config"; //para carregar a variavel ambientes

import { PrismaClient } from "generated/prisma/index.js";
import { randomUUID } from "node:crypto";
import { execSync } from "node:child_process";

const prisma = new PrismaClient();

function generateUniqueDatabaseURL(schemaId: string) {
	if (!process.env.DATABASE_URL) {
		throw new Error("Please provider a DATABASE_URL environment variable.");
	}

	const url = new URL(process.env.DATABASE_URL);
	//método para criar queryParams em uma URL (tudo q vem aós ?)
	url.searchParams.set("schema", schemaId); // essa parte vai trocar o schema da variavel ambiente DATABASEURL pelo schema q vamos passar para a função

	return url.toString();
}

const schemaId = randomUUID();

//execute antes de todos os testes:
beforeAll(async () => {
	const databaseURL = generateUniqueDatabaseURL(schemaId);
	//sobrescrevendo a variavel de ambiente
	process.env.DATABASE_URL = databaseURL;

	execSync("pnpm prisma migrate deploy");
});

//execute depois de todos os testes:
afterAll(async () => {
	//console.log("depois");
	await prisma.$executeRawUnsafe(`DROP SCHEMA IF EXISTS "${schemaId}" CASCADE`);
	//para garantir que o prisma foi desconectado e ñ sobrou nenhuma conexão aberta
	await prisma.$disconnect();
});
