interface CalculoImposto {
  calcular(preco: number, quantidade: number): number;
}

class ImpostoEletronico implements CalculoImposto {
  calcular(preco: number, quantidade: number): number {
    const subtotal = preco * quantidade;
    return subtotal + subtotal * 0.15;
  }
}

class ImpostoAlimento implements CalculoImposto {
  calcular(preco: number, quantidade: number): number {
    const subtotal = preco * quantidade;
    return subtotal + subtotal * 0.05;
  }
}

class ImpostoVestuario implements CalculoImposto {
  calcular(preco: number, quantidade: number): number {
    const subtotal = preco * quantidade;
    return subtotal + subtotal * 0.10;
  }
}

class ImpostoLivro implements CalculoImposto {
  calcular(preco: number, quantidade: number): number {
    return preco * quantidade;
  }
}

class CalculadoraPedido {
  constructor(private calculos: Map<string, CalculoImposto>) {}

  calcularTotal(tipoProduto: string, preco: number, quantidade: number): number {
    const estrategia = this.calculos.get(tipoProduto);

    if (!estrategia) {
      throw new Error(`Tipo de produto não suportado: ${tipoProduto}`);
    }

    return estrategia.calcular(preco, quantidade);
  }
}

interface ProcessadorPagamento {
  processar(valor: number): void;
}

class PagamentoCartao implements ProcessadorPagamento {
  processar(valor: number): void {
    console.log(`Processando cartão: R$ ${valor.toFixed(2)}`);
  }
}

class PagamentoBoleto implements ProcessadorPagamento {
  processar(valor: number): void {
    console.log(`Gerando boleto: R$ ${valor.toFixed(2)}`);
  }
}

class PagamentoPix implements ProcessadorPagamento {
  processar(valor: number): void {
    console.log(`Gerando QR Code PIX: R$ ${valor.toFixed(2)}`);
  }
}

class PagamentoCriptomoeda implements ProcessadorPagamento {
  processar(valor: number): void {
    console.log(`Processando pagamento com criptomoeda: R$ ${valor.toFixed(2)}`);
  }
}

class PagamentoService {
  constructor(private processadores: Map<string, ProcessadorPagamento>) {}

  processarPagamento(formaPagamento: string, valor: number): void {
    const processador = this.processadores.get(formaPagamento);

    if (!processador) {
      throw new Error(`Forma de pagamento não suportada: ${formaPagamento}`);
    }

    processador.processar(valor);
  }
}

class ConfirmacaoService {
  enviar(email: string, valor: number): void {
    console.log(
      `Enviando email para ${email}: Seu pedido de R$ ${valor.toFixed(2)} foi confirmado!`
    );
  }
}

class PedidoService {
  constructor(
    private calculadoraPedido: CalculadoraPedido,
    private pagamentoService: PagamentoService,
    private confirmacaoService: ConfirmacaoService
  ) {}

  fecharPedido(
    tipoProduto: string,
    preco: number,
    quantidade: number,
    formaPagamento: string,
    email: string
  ): void {
    const total = this.calculadoraPedido.calcularTotal(tipoProduto, preco, quantidade);
    this.pagamentoService.processarPagamento(formaPagamento, total);
    this.confirmacaoService.enviar(email, total);
  }
}

const calculos = new Map<string, CalculoImposto>();
calculos.set("ELETRONICO", new ImpostoEletronico());
calculos.set("ALIMENTO", new ImpostoAlimento());
calculos.set("VESTUARIO", new ImpostoVestuario());
calculos.set("LIVRO", new ImpostoLivro());

const processadores = new Map<string, ProcessadorPagamento>();
processadores.set("CARTAO_CREDITO", new PagamentoCartao());
processadores.set("BOLETO", new PagamentoBoleto());
processadores.set("PIX", new PagamentoPix());
processadores.set("CRIPTOMOEDA", new PagamentoCriptomoeda());