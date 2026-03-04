import { useState } from "react";

const Form = () => {

    const [peso, setPeso] = useState(0);
    const [altura, setAltura] = useState(0);
    const [resultado, setResultado] = useState("");
    const [cor, setCor] = useState("black");

    const calcularIMC = (peso, altura) => {
        const imc =  (peso / (altura * altura)).toFixed(1);

        if (imc < 18.5) {
            setResultado(imc + " - MAGREZA");
            setCor("black");
        } else if (imc < 25) {
            setResultado(imc + " - NORMAL");
            setCor("black");
        } else if (imc < 30) {
            setResultado(imc + " - SOBREPESO");
            setCor("red");
        } else if (imc < 40) {
            setResultado(imc + " - OBESIDADE");
            setCor("red");
        } else {
            setResultado(imc + " - OBESIDADE GRAVE");
            setCor("red");
        }
    }

    return (
        <div>
            <label htmlFor="kg">Peso: </label>
            <input type="number" name="kg" id="kg" min={0} step={0.01} onChange={(e) => setPeso(e.target.value)} /><br />

            <label htmlFor="altura">Altura: </label>
            <input type="number" name="altura" id="altura" min={0} step={0.01} onChange={(e) => setAltura(e.target.value)} /><br />

            <button onClick={() => calcularIMC(peso, altura)}>Calcular</button>

            <hr />

            <label htmlFor="resultado">Resultado: </label>
            <input type="text" name="resultado" id="resultado" value={resultado} style={{color: cor}} readOnly />
        </div>
    );
}

export default Form;