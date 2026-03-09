"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ImpostoEletronico {
    calcular(preco, quantidade) {
        const subtotal = preco * quantidade;
        return subtotal + subtotal * 0.15;
    }
}
class ImpostoAlimento {
    calcular(preco, quantidade) {
        const subtotal = preco * quantidade;
        return subtotal + subtotal * 0.05;
    }
}
class ImpostoVestuario {
    calcular(preco, quantidade) {
        const subtotal = preco * quantidade;
        return subtotal + subtotal * 0.10;
    }
}
class ImpostoLivro {
    calcular(preco, quantidade) {
        return preco * quantidade;
    }
}
class CalculadoraPedido {
    calculos;
    constructor(calculos) {
        this.calculos = calculos;
    }
    calcularTotal(tipoProduto, preco, quantidade) {
        const estrategia = this.calculos.get(tipoProduto);
        if (!estrategia) {
            throw new Error(`Tipo de produto não suportado: ${tipoProduto}`);
        }
        return estrategia.calcular(preco, quantidade);
    }
}
class PagamentoCartao {
    processar(valor) {
        console.log(`Processando cartão: R$ ${valor.toFixed(2)}`);
    }
}
class PagamentoBoleto {
    processar(valor) {
        console.log(`Gerando boleto: R$ ${valor.toFixed(2)}`);
    }
}
class PagamentoPix {
    processar(valor) {
        console.log(`Gerando QR Code PIX: R$ ${valor.toFixed(2)}`);
    }
}
class PagamentoCriptomoeda {
    processar(valor) {
        console.log(`Processando pagamento com criptomoeda: R$ ${valor.toFixed(2)}`);
    }
}
class PagamentoService {
    processadores;
    constructor(processadores) {
        this.processadores = processadores;
    }
    processarPagamento(formaPagamento, valor) {
        const processador = this.processadores.get(formaPagamento);
        if (!processador) {
            throw new Error(`Forma de pagamento não suportada: ${formaPagamento}`);
        }
        processador.processar(valor);
    }
}
class ConfirmacaoService {
    enviar(email, valor) {
        console.log(`Enviando email para ${email}: Seu pedido de R$ ${valor.toFixed(2)} foi confirmado!`);
    }
}
class PedidoService {
    calculadoraPedido;
    pagamentoService;
    confirmacaoService;
    constructor(calculadoraPedido, pagamentoService, confirmacaoService) {
        this.calculadoraPedido = calculadoraPedido;
        this.pagamentoService = pagamentoService;
        this.confirmacaoService = confirmacaoService;
    }
    fecharPedido(tipoProduto, preco, quantidade, formaPagamento, email) {
        const total = this.calculadoraPedido.calcularTotal(tipoProduto, preco, quantidade);
        this.pagamentoService.processarPagamento(formaPagamento, total);
        this.confirmacaoService.enviar(email, total);
    }
}
const calculos = new Map();
calculos.set("ELETRONICO", new ImpostoEletronico());
calculos.set("ALIMENTO", new ImpostoAlimento());
calculos.set("VESTUARIO", new ImpostoVestuario());
calculos.set("LIVRO", new ImpostoLivro());
const processadores = new Map();
processadores.set("CARTAO_CREDITO", new PagamentoCartao());
processadores.set("BOLETO", new PagamentoBoleto());
processadores.set("PIX", new PagamentoPix());
processadores.set("CRIPTOMOEDA", new PagamentoCriptomoeda());
//# sourceMappingURL=index.js.map