export class Slug {
	public value: string;

	private constructor(value: string) {
		this.value = value;
	}

	static create(slug: string) {
		return new Slug(slug);
	}

	/**
	 *recives a string and normalize it as a slug
	 *
	 *example: "An example title" --> an-example-title
	 *
	 * @param text {string}
	 */
	static createFromText(text: string) {
		//fazer a tratativa da string
		const slugText = text
			.normalize("NFKD")
			.toLowerCase()
			.trim()
			.replace(/\s+/g, "-")
			.replace(/[^\w-]+/g, "")
			.replace(/_/g, "-")
			.replace(/--+/g, "-")
			.replace(/-$/g, "");

		return new Slug(slugText); //o arg q ele espera recebe (value) é o texto da slug ja formatado.
	}
}
