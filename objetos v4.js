let conta = {
    titular: "Alexandre",
    saldo: 1000,

    depositar: function(valor) {
        this.saldo += valor

        return `Saldo da sua conta atual com o deposito: ${this.saldo}`
    }
}

console.log(conta.depositar(500))