export class Pedido {
    #id;
    #clienteId;
    #subTotal;
    #status;

    constructor(clienteId, subTotal, status, id) {
        this.clienteId = clienteId;
        this.subTotal = subTotal;
        this.status = status;
        this.id = id;
    }

    get id() {
        return this.#id;
    }

    get clienteId() {
        return this.#clienteId;
    }

    get subTotal() {
        return this.#subTotal;
    }

    get status() {
        return this.#status;
    }

    set id(value) {
        if (value && value <= 0) {
            throw new Error("ID inválido");
        }
        this.#id = value;
    }

    set clienteId(value) {
        if (value !== null && value <= 0) {
            throw new Error("Cliente inválido");
        }
        this.#clienteId = value;
    }

    set subTotal(value) {
        if (value === undefined || value < 0) {
            throw new Error("Subtotal inválido");
        }
        this.#subTotal = value;
    }

    set status(value) {
        this.#status = value;
    }

    static criar(dados) {
        return new Pedido(
            dados.ClienteId,
            dados.subTotal,
            dados.status,
            null
        );
    }

    static editar(dados, id) {
        return new Pedido(
            dados.ClienteId,
            dados.subTotal,
            dados.status,
            id
        );
    }
}