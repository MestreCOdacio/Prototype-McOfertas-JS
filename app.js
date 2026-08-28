class McOferta{
    constructor(numPedido, numMcOferta, nmLanche, tmBatata, tmRefri){
        this.numPedido = numPedido;
        this.numMcOferta = numMcOferta;
        this.nmLanche = nmLanche;
        this.tmBatata = tmBatata;
        this.tmRefri = tmRefri;
    }

    clone(){
        return new McOferta(this.numPedido, this.numMcOferta,this.nmLanche,this.tmBatata,this.tmRefri);
    }
}

class GerenciaPedido{
    constructor(){
        this.pedidos = {};
    }

    addPedido(numPedido, numMcOferta, nmLanche, tmBatata, tmRefri){
        const pedido = new McOferta(numPedido, numMcOferta, nmLanche, tmBatata, tmRefri);
        this.pedidos[numMcOferta] = pedido;
    }

    getPedidoById(numMcOferta){
        const pedidoOriginal = this.pedidos[numMcOferta];
        if(pedidoOriginal){
            return pedidoOriginal.clone();
        }
        else{
            return null;
        }
    }
}

const gerencia = new GerenciaPedido();

gerencia.addPedido(0, 1, "Bic Mac", "Batata Media", "Refri Medio");
gerencia.addPedido(0, 2, "Quarteirao com Queijo", "Batata Media", "Refri Medio");
gerencia.addPedido(0, 3, "McChicken", "Batata Media", "Refri Medio");
gerencia.addPedido(0, 4, "Cheddar McMelt", "Batata Media", "Refri Medio");
gerencia.addPedido(0, 5, "Quarteirao Duplo com Queijo", "Batata Media", "Refri Medio");

const pedidoClone1 = gerencia.getPedidoById(1);
if (pedidoClone1){
    pedidoClone1.numPedido = 1;
    pedidoClone1.tmBatata = "Batata Grande";
}

const pedidoClone2 = gerencia.getPedidoById(4);
if (pedidoClone2){
    pedidoClone2.numPedido = 2;
    pedidoClone2.tmRefri = "Refri Pequeno";
    pedidoClone2.tmBatata = "Batata Pequena";
}

const pedidoClone3 = gerencia.getPedidoById(2);
if (pedidoClone3){
    pedidoClone3.numPedido = 3
    pedidoClone3.tmBatata = "Batata Mega";
    pedidoClone3.tmRefri = "Refri Grande";
}

console.log("McOfertas");
console.log(gerencia.getPedidoById(1));
console.log(gerencia.getPedidoById(2));
console.log(gerencia.getPedidoById(3));
console.log(gerencia.getPedidoById(4));
console.log(gerencia.getPedidoById(5));

console.log("Pedidos");
console.log(pedidoClone1);
console.log(pedidoClone2);
console.log(pedidoClone3);
