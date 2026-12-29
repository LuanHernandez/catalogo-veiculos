const prompt = require("prompt-sync")();
// fs: file system-pacote com funções para manipular arquivos
const fs = require("fs");
// obtém o caminho de um arquivo (html gerado)
const path = require("path");

const produtos = [];
// criamos um array vazio(ela permite armazenar vários elementos dentro de uma unica variável)

const arquivoDados = "veiculos.txt";
// onde os arquivos estão armazenados

function converterNumero(valor) {
  return Number(valor.replace(/\./g, "").replace(",", "."));
// o replace procura todos os pontos "/\./" e substitui por nada ""
// o replace ",", "." substitui a vírgula por ponto
}

function incluir() {
  console.clear();
  console.log("Cadastro de Veículos");
  console.log("-".repeat(30));

  const marca = prompt("Marca...........: ");
  const modelo = prompt("Modelo..........: ");
  const ano = Number(prompt("Ano.............: "));
  const quilometragem = converterNumero(prompt("Quilometragem...: "));
  const detalhes = prompt("Mais detalhes...: ");
  const foto = prompt("Foto...........: ");
  const preco = converterNumero(prompt("Preço R$........: "));
  //converteNumero para aceitar valores como 180.000 e 37.500,00

  produtos.push({ marca, modelo, ano, quilometragem, detalhes, foto, preco });
  // "produtos" é nosso array, push adiona novo elemento. "{ }" cria objeto

  console.log("Ok! Veículo cadastrado com sucesso");
}

function pesquisar() {
  console.clear();

  console.log("PESQUISA DE VEÍCULOS");
  console.log("=".repeat(120));

  const pesquisa = prompt("Informe marca ou modelo (separe por vírgula): ")
    .split(",") //.split divide o texto sempre que encontrar uma vírgula
    .map(item => item.trim().toUpperCase()) // trim remove espaços desnecessários
    .filter(item => item !== "");
    // toUpperCase transoforma as letras em maiúsculas
    // .map percorre todos os elementos do array

    
    // includes() verifica se o texto contém outro texto
    // p representa o veículo que está sendo analisado no momento
    // filter percorre o aray e busca oque atende a condição
  const encontrados = produtos.filter(p =>
    pesquisa.some(termo =>
      p.marca.toUpperCase().includes(termo) ||
      p.modelo.toUpperCase().includes(termo)
    )
  );

  if (encontrados.length === 0) {
    console.log("\nNenhum veículo encontrado.");
    return;
  }

  const largura = 58; // largura padrão de 58 caracteres

  // (p, numero) cria uma função dentro da função
function montarVeiculo(p, numero) {
    return [
      `VEÍCULO ${numero}`,
      `Marca.................: ${p.marca}`,
      `Modelo................: ${p.modelo}`,
      `Ano...................: ${p.ano}`,
      `Quilometragem.........: ${p.quilometragem.toLocaleString("pt-BR")} km`,
      `Preço.................: ${p.preco.toLocaleString("pt-BR", {
        style: "currency", //indica formato monetário
        currency: "BRL" // moeda brasileira, o real
      })}`,
      `Detalhes..............: ${p.detalhes}`,
      "-".repeat(largura)
    ];
  }

  for (let i = 0; i < encontrados.length; i += 2) {

    const veiculo1 = montarVeiculo(encontrados[i], i + 1);

    const veiculo2 = encontrados[i + 1]
      ? montarVeiculo(encontrados[i + 1], i + 2)// ? executa a expressão se a codição anterior for verdadeira
      : []; // ":" indica oque acontece se a condição for falsa

    const altura = Math.max(veiculo1.length, veiculo2.length);
    // math.max quantas linhas precisam ser impressas

    for (let j = 0; j < altura; j++) { // j nome escolhido para variavel é usado com segundo contador, loop dentro de loop por exemplo
      const coluna1 = (veiculo1[j] || "").padEnd(largura); // padEnd completa o texto com espaços
      const coluna2 = veiculo2[j] || "";

      console.log(coluna1 + "    " + coluna2); // deixa meu "texto" "horizontal"
    }

    console.log(""); // imprime uma linha vazia apenas
  }

  console.log("Total de veículos encontrados: " + encontrados.length);
}

function paginaWeb() {
  console.clear();
  console.log("Gerando catálogo de veículos...");

  let conteudo = `
  <!DOCTYPE html>
  <html lang="pt-br">
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Veículos à Venda</title>

     <style>
    body {
        font-family: Arial; 
        margin: 20px;
        background-color: #f4f4f4;
    }

    h1 {
        color: rgb(119, 8, 8);
        text-align: center;
    }

    table {
        width: 100%;
        border-collapse: collapse;
        background-color: #fff;
        box-shadow: 1px 1px 6px #999;
        border-radius: 8px;
        overflow: hidden;
    }

    th, td {
        padding: 12px;
        border-bottom: 1px solid #ccc;
    }

    th {
        background-color: #e0dede;
        color: #333;
        text-align: left;
    }

    img {
        width: 150px;
        height: 100px;
        object-fit: cover;
        border-radius: 6px;
    }

    tr:hover {
        background-color: #f9f9f9;
        box-shadow: 0 2px 8px #999;
    }

    .centro {
        text-align: center;
    }
</style>

  </head>

  <body>
      <h1>Veículos à Venda</h1>

      <table>
          <thead>
              <tr>
                  <th>Marca</th>
                  <th>Modelo</th>
                  <th>Ano</th>
                  <th>Quilometragem</th>
                  <th>Detalhes</th>
                  <th>Preço</th>
                  <th>Foto</th>
              </tr>
          </thead>

          <tbody>
  `;

  for (const p of produtos) { //É um for...of.

    // += acrescenta texto ao conteúdo que já existe
      conteudo += ` 
          <tr>
              <td>${p.marca}</td>
              <td>${p.modelo}</td>
              <td>${p.ano}</td>
              <td>${p.quilometragem} km</td>
              <td>${p.detalhes}</td>
              <td>${p.preco.toLocaleString("pt-BR", { //transformar o numero em texto formatado
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0 // toLocaleString determina que o preço seja exibido sem casas decimais
})}</td>
              <td>
                  <img src="${p.foto}" alt="${p.marca} ${p.modelo}"> 
              </td>
          </tr>
      `;
  }

  conteudo += `
          </tbody>
      </table>
  </body>
  </html>
  `;

  fs.writeFileSync("veiculos.html", conteudo); // fs modulo de arquivos e writeFileSync() grava um arquivo

  const caminho = path.resolve("veiculos.html"); // transforma o caminho em endereço que o navegador consegue interpretar
  const url = "file:///" + caminho.replace(/\\/g, "/");

  console.log("Catálogo criado com sucesso!");
  console.log("Acesse:", url);
}

function listar() {
  console.clear();

  console.log("LISTA DE VEÍCULOS");
  console.log("=".repeat(120));

  if (produtos.length === 0) {
    console.log("Nenhum veículo cadastrado.");   // esse if verifica se o array está vazio
    return;
  }

  const largura = 58;

  function montarVeiculo(p, numero) {
    return [
      `VEÍCULO ${numero}`,
      `Marca.................: ${p.marca}`,
      `Modelo................: ${p.modelo}`,
      `Ano...................: ${p.ano}`,
      `Quilometragem.........: ${p.quilometragem.toLocaleString("pt-BR")} km`,
      `Preço.................: ${p.preco.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
      })}`,
      `Detalhes..............: ${p.detalhes}`,
      "-".repeat(largura)
    ];
  }

  for (let i = 0; i < produtos.length; i += 2) {

    const veiculo1 = montarVeiculo(produtos[i], i + 1);

    const veiculo2 = produtos[i + 1]
      ? montarVeiculo(produtos[i + 1], i + 2)
      : [];

    const altura = Math.max(veiculo1.length, veiculo2.length); // qual dos dois arrays possui mais elementos e guardar

    for (let j = 0; j < altura; j++) {
      const coluna1 = (veiculo1[j] || "").padEnd(largura);
      const coluna2 = veiculo2[j] || "";

      console.log(coluna1 + "    " + coluna2); // alinhar duas colunas
    }

    console.log("");
  }

  console.log("Total de veículos cadastrados: " + produtos.length);
}

function resumo() {
  console.clear();

  console.log("RESUMO DOS VEÍCULOS");
  console.log("=".repeat(55));

  const quantidade = produtos.length;

  console.log("Quantidade de veículos".padEnd(30, ".") + `: ${quantidade}`);

  let total = 0;

  for (const p of produtos) {
    total += p.preco;
  }

  console.log("Valor total dos veículos".padEnd(30, ".") + `: R$ ${total.toLocaleString("pt-BR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
})}`);

  if (quantidade > 0) {
    const media = total / quantidade;

    console.log(`Preço médio...................: R$ ${media.toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`);

    let maisCaro = produtos[0];

    for (const p of produtos) {
      if (p.preco > maisCaro.preco) {
        maisCaro = p;
      }
    }

    console.log(`Veículo mais caro.............: ${maisCaro.marca} ${maisCaro.modelo}`);
    console.log(`Preço.........................: R$ ${maisCaro.preco.toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`);

    let maisBarato = produtos[0];

    for (const p of produtos) {
      if (p.preco < maisBarato.preco) {
        maisBarato = p;
      }
    }

    console.log(`Veículo mais barato...........: ${maisBarato.marca} ${maisBarato.modelo}`);
    console.log(`Preço.........................: R$ ${maisBarato.preco.toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`);
  }
}

function alterar() {
  console.clear();
  console.log("Alteração de Veículos");
  console.log("=".repeat(30));

  listar();

  const num = Number(prompt("Número do veículo: "));

  if (num < 1 || num > produtos.length || !Number.isInteger(num)) {
    console.log("Número inválido!");
    return;
  }

  const p = produtos[num - 1];

  console.log("\nInforme os novos dados:");
  
  p.marca = prompt(`Marca (${p.marca}): `) || p.marca;
  p.modelo = prompt(`Modelo (${p.modelo}): `) || p.modelo;
  
  const novoAno = prompt(`Ano (${p.ano}): `);
  if (novoAno !== "") p.ano = Number(novoAno);

  const novaKm = prompt(`Quilometragem (${p.quilometragem}): `);
  if (novaKm !== "") p.quilometragem = converterNumero(novaKm);

  p.detalhes = prompt(`Detalhes (${p.detalhes}): `) || p.detalhes;
  p.foto = prompt(`Foto (${p.foto}): `) || p.foto;

  const novoPreco = prompt(`Preço (${p.preco}): `);
  if (novoPreco !== "") p.preco = converterNumero(novoPreco);

  console.log("\nVeículo alterado com sucesso!");
}

function excluir() {
  console.clear();
  console.log("Exclusão de Veículos");
  console.log("=".repeat(30));

  listar();

  const num = Number(prompt("Número do veículo que deseja excluir: "));

  if (num < 1 || num > produtos.length || !Number.isInteger(num)) {
    console.log("Número inválido!");
    return;
  }

  produtos.splice(num - 1, 1);

  console.log("Veículo excluído com sucesso!");
}

function gravaDados() {
  const dados = [];

  for (const p of produtos) {
    dados.push(
      `${p.marca};${p.modelo};${p.ano};${p.quilometragem};${p.detalhes};${p.foto};${p.preco}`
    );
  }

  fs.writeFileSync(arquivoDados, dados.join("\n"));
}


function recuperaDados() {
  if (!fs.existsSync(arquivoDados)) {
    return;
  }
  const dados = fs.readFileSync(arquivoDados, "utf-8").split("\n");

  for (const linha of dados) {

    if (linha.trim() === "") {
      continue;
    }

    const partes = linha.split(";");

    produtos.push({
      marca: partes[0],
      modelo: partes[1],
      ano: Number(partes[2]),
      quilometragem: Number(partes[3]),
      detalhes: partes[4],
      foto: partes[5],
      preco: Number(partes[6])
    });
  }
}

function menuPrincipal() {
  let opcao;

  do {
    console.clear();
    console.log("GERENCIAMENTO DE VEÍCULOS");
    console.log("=".repeat(30));
    console.log("1. Incluir veículo");
    console.log("2. Listar veículos");
    console.log("3. Pesquisar veículo");
    console.log("4. Gerar página web");
    console.log("5. Resumo dos veículos");
    console.log("6. Alterar veículo");
    console.log("7. Excluir veículo");
    console.log("8. Finalizar");
    console.log("=".repeat(30));

    opcao = Number(prompt("Escolha uma opção: "));

    switch (opcao) {
      case 1:
        incluir();
        break;
      case 2:
        listar();
        break;
      case 3:
        pesquisar();
        break;
      case 4:
        paginaWeb();
        break;
      case 5:
        resumo();
        break;
      case 6:
        alterar();
        break;
      case 7:
        excluir();
        break;
      case 8:
        console.log("Finalizando o sistema...");
        break;
      default:
        console.log("Opção inválida!");
    }

    if (opcao !== 8) {
      prompt("\nPressione ENTER para continuar...");
    }

  } while (opcao !== 8);
}


console.log("Carregando veículos...");

recuperaDados();

menuPrincipal();

gravaDados();
//paginaweb

console.log("Dados salvos com sucesso!");
console.log("Sistema finalizado.");
