const fs = require("fs");


function lerArquivo(caminho) {
  const dados = fs.readFileSync(caminho, "utf8");
  return JSON.parse(dados);
}


function adicionarObjeto(objeto, caminho) {
  const dados = lerArquivo(caminho);

  dados.push(objeto);

  fs.writeFileSync(caminho, JSON.stringify(dados, null, 2));
}


function buscarPorNome(nome, caminho) {
  const dados = lerArquivo(caminho);

  return dados.find(obj => obj.nome === nome);
}


function removerPorNome(nome, caminho) {
  let dados = lerArquivo(caminho);

  dados = dados.filter(obj => obj.nome !== nome);

  fs.writeFileSync(caminho, JSON.stringify(dados, null, 2));
}


module.exports = {
  lerArquivo,
  adicionarObjeto,
  buscarPorNome,
  removerPorNome
};
