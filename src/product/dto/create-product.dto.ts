export class CreateProductDto {
    constructor(
        public name: string,
        public description: string | null,
    ){}
    static validate( data: { [key: string]: any }  ): [string | undefined, CreateProductDto | undefined]  {
        const { name, description } = data
        if( !name ) return ["Name is required", undefined];

        return [undefined, new CreateProductDto(name, description)]
    }
}