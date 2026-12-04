function Botao({ children, tipo = 'button', onClick, cor = 'normal' }) {
    return (
        <button
            type={tipo}
            className={`botao ${cor}`}
            onClick={onClick}
        >
            {children}
        </button>
    )
}

export default Botao