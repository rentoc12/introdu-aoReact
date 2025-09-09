import './form.css'
import { useState } from "react"

const CalcIMC = () => {
        const[altura, setAltura] = useState("");
        const[peso, setPeso] = useState("");
        const[classficacao, setClassificacao] = useState("");
        const [imc, setImc] = useState<number | null>(null);

        const imcResult = () => {
            const alturaImc = parseFloat(altura.replace(",", "."));
            const pesoImc = parseFloat(peso.replace(",", "."));

        const result = pesoImc / (alturaImc * alturaImc);
        setImc(Number(result.toFixed(2)))

        if (result <18.5) {
            setClassificacao("abaixo do peso");
        } else if (result < 24.9) {
            setClassificacao("peso normal")
        } else if (result <29.9) {
            setClassificacao("sobrepeso")
        } else if (result < 34.9) {
            setClassificacao("obesidade grau 1")
        } else if (result <39.9) {
            setClassificacao("Obesidade grau 2")
        } else{
            setClassificacao("Obesidade grau 3")
        }
        }

        


    return (
        <div >
        <form className='container'>
            <h2 className='title'>Calculadora IMC</h2>
            <h3 className='title-secondary'>Digite seu peso ex: 1,80</h3>
            <input className="form-input" type="number" placeholder="Digite sua altura" onChange={({target}) => setAltura(target.value)}/>
            <h3 className='title-secondary'>Digite seu peso ex: 80</h3>
            <input className="form-input" type="number" placeholder="Digite seu peso" onChange={({target}) => setPeso(target.value)} />
            <br />
            <button className="form-btn" type="submit" onClick={imcResult}>Confira agora </button>
            
            <p>Seu imc é: {imc}</p>
            <p>sua classficacao é: {classficacao}</p>
            </form>
        </div>
    )
}

export default CalcIMC;