export namespace storage {
	
	export class Engine {
	    id: number;
	    name: string;
	    length: string;
	    weight: string;
	    description: string;
	    diameter: string;
	    delays: string;
	    propellant_weight: string;
	    manufacturer: string;
	    fileName?: string;
	
	    static createFrom(source: any = {}) {
	        return new Engine(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.length = source["length"];
	        this.weight = source["weight"];
	        this.description = source["description"];
	        this.diameter = source["diameter"];
	        this.delays = source["delays"];
	        this.propellant_weight = source["propellant_weight"];
	        this.manufacturer = source["manufacturer"];
	        this.fileName = source["fileName"];
	    }
	}

}

