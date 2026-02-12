const {
  lerArquivo,
  adicionarObjeto,
  buscarPorNome,
  removerPorNome
} = require("./arquivo");


const caminho = "./dados.txt";


console.log("Dados iniciais:");
console.log(lerArquivo(caminho));


const novoObjeto = [{
  nome: "Ana",
  anoNascimento: 1990
},
{
  nome: "João",
  anoNascimento: 1983
},

];
for (const obj of novoObjeto) {
  adicionarObjeto(obj, caminho);
}

console.log("\nDepois de adicionar:");
console.log(lerArquivo(caminho));

// 3) Buscar objeto
const resultado = buscarPorNome("Ana", caminho);

console.log("\nResultado da busca:");
console.log(resultado);

// 4) Remover objeto
removerPorNome("Julia", caminho);

console.log("\nDepois de remover:");
console.log(lerArquivo(caminho));
