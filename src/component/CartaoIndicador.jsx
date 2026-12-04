function CartaoIndicador({ titulo, valor, icone, cor }) {
    return (
        <div className="cartao-indicador">
            <div className={`indicador-icone ${cor}`}>
                {icone}
            </div>

            <div>
                <p>{titulo}</p>
                <h2>{valor}</h2>
            </div>
        </div>
    )
}

export default CartaoIndicador