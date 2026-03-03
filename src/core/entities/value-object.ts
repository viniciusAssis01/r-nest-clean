//core>entities>value-object.ts
export abstract class ValueObject<Props> {
	protected props: Props;

	protected constructor(props: Props) {
		this.props = props;
	}

	public equals(vo: ValueObject<unknown>) {
		if (vo === this || vo === undefined) {
			return false; //vamos retornar false, pois ele e vazio, logo ñ pode ser igual
		}

		if (vo.props === undefined) {
			return false;
		}

		return JSON.stringify(vo.props) === JSON.stringify(this.props);
	}
}
