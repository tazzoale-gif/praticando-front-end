function verificarFreteGratis(valorProduto){
    if(valorProduto > 200){
        return `Frete gratis`
    }
    else{
        return `Frete Pago`
    }
}

console.log(verificarFreteGratis(300))
