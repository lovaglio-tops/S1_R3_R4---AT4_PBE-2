export class ItensPedido {
    #id;
    #pedidoId;
    #produtoId;
    #quantidade;
    #valorItem;

    //Contrutor
    constructor(pProdutoId, pQuantidade, pValorItem, pId, pPedidoId) {
        this.#produtoId = pProdutoId;
        this.#quantidade = pQuantidade;
        this.#valorItem = pValorItem;
        this.#id = pId;
        this.#pedidoId = pPedidoId;
    }

    //getters

    get id() {
        return this.#id
    }
    get pedidoId() {
        return this.#pedidoId
    }
    get produtoId() {
        return this.#produtoId
    }
    get quantidade() {
        return this.#quantidade
    }
    get valorItem() {
        return this.#valorItem
    }
    get produtoId() {
        return this.#produtoId
    }

    //setters

    set id(value) {
        this.#validarId(value);
        this.#id = value
    }
    set ClienteId(value) {
        this.#validarPedidoId(value);
        this.#pedidoId = value
    }
    set subTotal(value) {
        this.#validarProdutoId(value);
        this.#produtoId = value
    }
    set quantidade(value) {
        this.#validarQuantidade(value);
        this.#quantidade = value
    }
    set valorItem(value) {
        this.#validarValorItem(value);
        this.#valorItem = value
    }

    //metodos Auxiliares

    #validarId(value) {
        if (value && value <= 0) {
            throw new Error("verifique o ID informado")
        }
    }
    #validarPedidoId(value) {
        if (!value || value <= 0) {
            throw new Error("verifique o ID do pedido informado")
        }
    }
    #validarProdutoId(value) {
        if (!value || value <= 0) {
            throw new Error("verifique o ID do produto informado")
        }
    }
    #validarQuantidade(value) {
        if (!value || value <= 0) {
            throw new Error("Não foi possivel obter o subtotal")
        }
    }
    #validarValorItem(value) {
        if (!value || value <= 0) {
            throw new Error("Não foi possivel obter o subtotal")
        }
    }
    static calcularSubTotalItens(itens) {
        return (itens.reduce(
            (total, item) => total + (item.valorItem * item.quantidade), 0
        ));
    }

    // Design Pattern 
    static criar(dados) {
        return new ItensPedido(dados.produtoId, dados.quantidade, dados.valorItem, null, null)
    }
    static editar(dados, id) {
        return new ItensPedido(dados.produtoId, dados.quantidade, dados.valorItem, id, dados.pedidoIdId)
    }
}