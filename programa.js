// ===== HINÁRIO IEIA - programa.js (passo 17: aplicativo instalável) =====
// Este arquivo é o "motor" do hinário. As letras ficam em hinos.js.

// 1) AS LÍNGUAS
const listas = {
  pt: {
    nome: "Português",
    dados: hinosPt,
    indice: (typeof indicePt !== "undefined") ? indicePt : null
  },
  chokwe: {
    nome: "Chokwe",
    dados: hinosChokwe,
    indice: (typeof indiceChokwe !== "undefined") ? indiceChokwe : null
  }
};

// 2) AS TELAS E OS ELEMENTOS DA PÁGINA
const telas = {
  inicio: document.getElementById("inicio"),
  indice: document.getElementById("indice"),
  resultados: document.getElementById("resultados"),
  favoritos: document.getElementById("favoritos"),
  configuracoes: document.getElementById("configuracoes"),
  sobre: document.getElementById("telaSobre"),
  hino: document.getElementById("hino")
};

const busca = document.getElementById("busca");
const tituloIndice = document.getElementById("tituloIndice");
const listaIndice = document.getElementById("listaIndice");
const listaResultados = document.getElementById("listaResultados");
const tituloHino = document.getElementById("tituloHino");
const letra = document.getElementById("letra");
const listaFavoritos = document.getElementById("listaFavoritos");
const btnFavorito = document.getElementById("btnFavorito");
const btnCompartilhar = document.getElementById("btnCompartilhar");
const mensagem = document.getElementById("mensagem");

let telaAnterior = "inicio";
let hinoAtual = null;

// FAVORITOS (ficam guardados no navegador)
const CHAVE_FAVORITOS = "hinarioFavoritos";

function lerFavoritos() {
  try {
    const guardado = localStorage.getItem(CHAVE_FAVORITOS);
    return guardado ? JSON.parse(guardado) : [];
  } catch (erro) {
    return [];
  }
}

function salvarFavoritos(lista) {
  try {
    localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(lista));
  } catch (erro) {
    // se não der para guardar, o app continua funcionando
  }
}

function chaveDoHino(lingua, numero) {
  return lingua + "-" + numero;
}

const ehFavorito = (l, n) => lerFavoritos().includes(chaveDoHino(l, n));

function atualizarBotaoFavorito() {
  if (!hinoAtual) {
    return;
  }
  if (ehFavorito(hinoAtual.lingua, hinoAtual.numero)) {
    btnFavorito.textContent = "Remover dos favoritos";
  } else {
    btnFavorito.textContent = "Marcar como favorito";
  }
}

function alternarFavorito() {
  const chave = chaveDoHino(hinoAtual.lingua, hinoAtual.numero);
  let lista = lerFavoritos();

  if (lista.includes(chave)) {
    lista = lista.filter(function (item) {
      return item !== chave;
    });
  } else {
    lista.push(chave);
  }

  salvarFavoritos(lista);
  atualizarBotaoFavorito();
}

// 3) MOSTRAR UMA TELA E ESCONDER AS OUTRAS
function mostrarTela(nome) {
  Object.keys(telas).forEach(function (n) {
    telas[n].hidden = (n !== nome);
  });
  telaAtual = nome;
  atualizarTelaAcesa();
  window.scrollTo(0, 0);
}

// 4) TIRAR ACENTOS E MAIÚSCULAS (para a pesquisa)
function semAcento(texto) {
  return texto.toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// 5) MONTAR A LETRA QUE APARECE NA TELA
function montarLetra(hino) {
  let texto = "";

  if (hino.secao) {
    texto += hino.secao + "\n";
  }

  if (hino.musica) {
    texto += "Música: " + hino.musica + "\n\n";
  } else if (hino.secao) {
    texto += "\n";
  }

  hino.estrofes.forEach(function (estrofe, posicao) {
    if (config.numerosEstrofes) {
      texto += (posicao + 1) + ".\n";
    }
    texto += estrofe + "\n\n";

    if (hino.coro && (!hino.coroApos || hino.coroApos === posicao + 1)) {
      texto += "CORO:\n" + hino.coro + "\n\n";
    }
  });

  if (hino.coro2) {
    texto += "SEGUNDO CORO:\n" + hino.coro2 + "\n";
  }

  return texto;
}

// 6) TEXTO USADO NA PESQUISA (título + letra, sem os números das estrofes)
function textoParaBusca(hino) {
  return semAcento(
    hino.titulo + " " + hino.estrofes.join(" ") + " " +
    (hino.coro || "") + " " + (hino.coro2 || "")
  );
}

// 7) ABRIR UM HINO
function abrirHino(lingua, numero) {
  const hino = listas[lingua].dados[numero];
  tituloHino.textContent = numero + ". " + hino.titulo;
  letra.textContent = montarLetra(hino);
  hinoAtual = { lingua: lingua, numero: numero };
  mensagem.hidden = true;
  atualizarBotaoFavorito();
  atualizarNavegacao();
  mostrarTela("hino");
}

// 8) CRIAR UMA LINHA CLICÁVEL NUMA LISTA
// tituloDoIndice (opcional): título que aparece no índice do livro.
function adicionarItem(lista, lingua, numero, telaOrigem, comEtiqueta, tituloDoIndice) {
  const hino = listas[lingua].dados[numero];
  let rotulo = tituloDoIndice || hino.titulo;

  if (comEtiqueta) {
    rotulo += " (" + listas[lingua].nome + ")";
  }

  const item = document.createElement("li");
  const botao = document.createElement("button");
  const textoTitulo = document.createElement("span");
  const textoNumero = document.createElement("span");

  textoTitulo.className = "titulo-item";
  textoTitulo.textContent = rotulo;
  textoNumero.className = "numero-item";
  textoNumero.textContent = numero;
  botao.appendChild(textoTitulo);
  botao.appendChild(textoNumero);

  botao.addEventListener("click", function () {
    telaAnterior = telaOrigem;
    abrirHino(lingua, numero);
  });

  item.appendChild(botao);
  lista.appendChild(item);
}

// 9) MOSTRAR O ÍNDICE DE UMA LÍNGUA
// Se a língua tem um índice na ordem do livro (indicePt), usa essa ordem.
// Se não tem (como o Chokwe por enquanto), usa a ordem alfabética.
function secoesDoIndice(lingua) {
  const dados = listas[lingua].dados;

  if (listas[lingua].indice) {
    return listas[lingua].indice;
  }

  const numeros = Object.keys(dados);
  numeros.sort(function (a, b) {
    return dados[a].titulo.localeCompare(dados[b].titulo, "pt");
  });
  return [{ titulo: "", numeros: numeros }];
}

function mostrarIndice(lingua) {
  const dados = listas[lingua].dados;

  tituloIndice.textContent = "Coros em " + listas[lingua].nome;
  listaIndice.innerHTML = "";

  secoesDoIndice(lingua).forEach(function (secao) {
    if (secao.titulo) {
      const cabecalho = document.createElement("li");
      cabecalho.className = "secao";
      cabecalho.textContent = secao.titulo;
      listaIndice.appendChild(cabecalho);
    }

    // cada item é um número, ou [número, "título do índice"]
    secao.numeros.forEach(function (item) {
      const numero = Array.isArray(item) ? item[0] : item;
      const tituloDoIndice = Array.isArray(item) ? item[1] : undefined;

      if (dados[numero]) {
        adicionarItem(listaIndice, lingua, String(numero), "indice", false, tituloDoIndice);
      }
    });
  });

  mostrarTela("indice");
}

// 10) PESQUISAR NAS DUAS LÍNGUAS
function pesquisar(texto) {
  const termo = semAcento(texto.trim());

  if (termo === "") {
    mostrarTela("inicio");
    return;
  }

  const soNumero = /^[0-9]+$/.test(termo);
  let achou = 0;
  listaResultados.innerHTML = "";

  Object.keys(listas).forEach(function (lingua) {
    const dados = listas[lingua].dados;

    Object.keys(dados).forEach(function (numero) {
      let combina;

      if (soNumero) {
        combina = (numero === termo);
      } else {
        combina = textoParaBusca(dados[numero]).includes(termo);
      }

      if (combina) {
        adicionarItem(listaResultados, lingua, numero, "resultados", true);
        achou++;
      }
    });
  });

  if (achou === 0) {
    const item = document.createElement("li");
    item.textContent = "Nada encontrado.";
    listaResultados.appendChild(item);
  }

  mostrarTela("resultados");
}

// 9B) ANTERIOR E PRÓXIMO DENTRO DO HINO (na ordem dos números)
const botoesAnterior = document.querySelectorAll(".anterior");
const botoesProximo = document.querySelectorAll(".proximo");

function numerosOrdenados(lingua) {
  return Object.keys(listas[lingua].dados).map(Number).sort(function (a, b) {
    return a - b;
  });
}

function vizinhosDoHino() {
  const lista = numerosOrdenados(hinoAtual.lingua);
  const posicao = lista.indexOf(Number(hinoAtual.numero));
  return { anterior: lista[posicao - 1], proximo: lista[posicao + 1] };
}

function atualizarNavegacao() {
  const vizinhos = vizinhosDoHino();

  botoesAnterior.forEach(function (botao) {
    const existe = (vizinhos.anterior !== undefined);
    botao.disabled = !existe;
    botao.textContent = existe ? "Anterior (" + vizinhos.anterior + ")" : "Anterior";
  });

  botoesProximo.forEach(function (botao) {
    const existe = (vizinhos.proximo !== undefined);
    botao.disabled = !existe;
    botao.textContent = existe ? "Próximo (" + vizinhos.proximo + ")" : "Próximo";
  });
}

botoesAnterior.forEach(function (botao) {
  botao.addEventListener("click", function () {
    const vizinhos = vizinhosDoHino();
    if (vizinhos.anterior !== undefined) {
      abrirHino(hinoAtual.lingua, String(vizinhos.anterior));
    }
  });
});

botoesProximo.forEach(function (botao) {
  botao.addEventListener("click", function () {
    const vizinhos = vizinhosDoHino();
    if (vizinhos.proximo !== undefined) {
      abrirHino(hinoAtual.lingua, String(vizinhos.proximo));
    }
  });
});

// 10) CONFIGURAÇÕES (ficam guardadas no navegador)
const CHAVE_CONFIG = "hinarioConfig";

const configPadrao = {
  fundo: "branco",
  corTexto: "auto",
  tamanho: 20,
  fonte: "simples",
  espacamento: "normal",
  alinhamento: "esquerda",
  numerosEstrofes: true,
  telaAcesa: false,
  tema: "claro"
};

const nomesFundos = ["branco", "creme", "verde", "azul", "escuro"];

const coresTexto = {
  preto: "#000000",
  azul: "#12305a",
  verde: "#1d4d2b",
  marrom: "#4a2c14",
  branco: "#ffffff"
};

const fontes = {
  simples: "Arial, sans-serif",
  serifa: "Georgia, serif",
  legivel: "Verdana, sans-serif",
  maquina: "'Courier New', monospace"
};

const espacamentos = { compacto: 1.3, normal: 1.6, amplo: 2 };

const campos = {
  corTexto: document.getElementById("cfgCorTexto"),
  tamanho: document.getElementById("cfgTamanho"),
  valorTamanho: document.getElementById("valorTamanho"),
  fonte: document.getElementById("cfgFonte"),
  espacamento: document.getElementById("cfgEspacamento"),
  alinhamento: document.getElementById("cfgAlinhamento"),
  numeros: document.getElementById("cfgNumeros"),
  telaAcesa: document.getElementById("cfgTelaAcesa"),
  tema: document.getElementById("cfgTema")
};

const notaTelaAcesa = document.getElementById("notaTelaAcesa");
const mensagemConfig = document.getElementById("mensagemConfig");
const quadrosDeFundo = [telas.hino, document.getElementById("exemplo")];

function lerConfig() {
  let guardada = {};
  try {
    guardada = JSON.parse(localStorage.getItem(CHAVE_CONFIG)) || {};
  } catch (erro) {
    guardada = {};
  }
  return Object.assign({}, configPadrao, guardada);
}

function salvarConfig() {
  try {
    localStorage.setItem(CHAVE_CONFIG, JSON.stringify(config));
  } catch (erro) {
    // se não der para guardar, o app continua funcionando
  }
}

let config = lerConfig();
let telaAtual = "inicio";
let bloqueioTela = null;
let pedindoBloqueio = false;

// Aplica as configurações na página inteira
function aplicarConfig() {
  const raiz = document.documentElement.style;
  const fundo = nomesFundos.includes(config.fundo) ? config.fundo : "branco";
  const fonte = fontes[config.fonte] || fontes.simples;
  const altura = espacamentos[config.espacamento] || espacamentos.normal;
  const tamanho = Number(config.tamanho) || 20;

  raiz.setProperty("--tamanho-letra", tamanho + "px");
  raiz.setProperty("--fonte-letra", fonte);
  raiz.setProperty("--altura-linha", altura);
  raiz.setProperty("--alinhamento-letra",
    config.alinhamento === "centro" ? "center" : "left");

  quadrosDeFundo.forEach(function (quadro) {
    nomesFundos.forEach(function (nome) {
      quadro.classList.remove("fundo-" + nome);
    });
    quadro.classList.add("fundo-" + fundo);
    quadro.style.color = coresTexto[config.corTexto] || "";
  });

  document.body.classList.toggle("tema-escuro", config.tema === "escuro");

  document.querySelectorAll(".cor").forEach(function (botao) {
    botao.classList.toggle("escolhida", botao.dataset.fundo === fundo);
  });

  campos.corTexto.value = config.corTexto;
  campos.tamanho.value = tamanho;
  campos.valorTamanho.textContent = tamanho + " px";
  campos.fonte.value = config.fonte;
  campos.espacamento.value = config.espacamento;
  campos.alinhamento.value = config.alinhamento;
  campos.numeros.checked = config.numerosEstrofes;
  campos.telaAcesa.checked = config.telaAcesa;
  campos.tema.value = config.tema;
}

// Muda uma configuração, guarda e aplica
function mudarConfig(chave, valor) {
  config[chave] = valor;
  salvarConfig();
  aplicarConfig();
  atualizarTelaAcesa();
}

// Manter a tela acesa (só enquanto um hino está aberto)
function atualizarTelaAcesa() {
  const deveManter = config.telaAcesa && telaAtual === "hino";

  if (deveManter && !bloqueioTela && !pedindoBloqueio && "wakeLock" in navigator) {
    pedindoBloqueio = true;
    navigator.wakeLock.request("screen").then(function (bloqueio) {
      pedindoBloqueio = false;
      if (config.telaAcesa && telaAtual === "hino") {
        bloqueioTela = bloqueio;
        bloqueio.addEventListener("release", function () {
          bloqueioTela = null;
        });
      } else {
        bloqueio.release();
      }
    }).catch(function () {
      pedindoBloqueio = false;
      bloqueioTela = null;
    });
  } else if (!deveManter && bloqueioTela) {
    bloqueioTela.release();
    bloqueioTela = null;
  }
}

document.addEventListener("visibilitychange", function () {
  if (document.visibilityState === "visible") {
    atualizarTelaAcesa();
  }
});

// Os controles da tela de configurações
document.querySelectorAll(".cor").forEach(function (botao) {
  botao.addEventListener("click", function () {
    mudarConfig("fundo", botao.dataset.fundo);
  });
});

campos.corTexto.addEventListener("change", function () {
  mudarConfig("corTexto", campos.corTexto.value);
});

campos.tamanho.addEventListener("input", function () {
  mudarConfig("tamanho", Number(campos.tamanho.value));
});

campos.fonte.addEventListener("change", function () {
  mudarConfig("fonte", campos.fonte.value);
});

campos.espacamento.addEventListener("change", function () {
  mudarConfig("espacamento", campos.espacamento.value);
});

campos.alinhamento.addEventListener("change", function () {
  mudarConfig("alinhamento", campos.alinhamento.value);
});

campos.numeros.addEventListener("change", function () {
  mudarConfig("numerosEstrofes", campos.numeros.checked);
});

campos.telaAcesa.addEventListener("change", function () {
  mudarConfig("telaAcesa", campos.telaAcesa.checked);
});

campos.tema.addEventListener("change", function () {
  mudarConfig("tema", campos.tema.value);
});

document.getElementById("btnApagarFavoritos").addEventListener("click", function () {
  if (confirm("Apagar todos os favoritos?")) {
    salvarFavoritos([]);
    avisar("Favoritos apagados.", mensagemConfig);
  }
});

document.getElementById("btnRestaurar").addEventListener("click", function () {
  if (confirm("Voltar todas as configurações ao padrão?")) {
    config = Object.assign({}, configPadrao);
    salvarConfig();
    aplicarConfig();
    atualizarTelaAcesa();
    avisar("Configurações restauradas.", mensagemConfig);
  }
});

// 10A) COMPARTILHAR O HINO
function avisar(texto, alvo) {
  const caixa = alvo || mensagem;
  caixa.textContent = texto;
  caixa.hidden = false;
  setTimeout(function () {
    caixa.hidden = true;
  }, 3000);
}

function textoParaCompartilhar() {
  const hino = listas[hinoAtual.lingua].dados[hinoAtual.numero];
  return hinoAtual.numero + ". " + hino.titulo +
    " (" + listas[hinoAtual.lingua].nome + ")\n\n" +
    montarLetra(hino) + "Hinário IEIA";
}

function compartilharHino() {
  if (!hinoAtual) {
    return;
  }

  const hino = listas[hinoAtual.lingua].dados[hinoAtual.numero];
  const texto = textoParaCompartilhar();

  if (navigator.share) {
    // abre o menu de compartilhar do celular (WhatsApp, etc.)
    navigator.share({ title: hino.titulo, text: texto }).catch(function () {
      // a pessoa fechou o menu sem enviar; não precisa fazer nada
    });
  } else if (navigator.clipboard) {
    // se não tiver menu de compartilhar, copia o texto
    navigator.clipboard.writeText(texto).then(function () {
      avisar("Hino copiado! Agora é só colar numa conversa.");
    }, function () {
      avisar("Não foi possível copiar o hino.");
    });
  } else {
    avisar("Compartilhar não funciona neste navegador.");
  }
}

// 10B) MOSTRAR A LISTA DE FAVORITOS
function mostrarFavoritos() {
  const itens = [];
  listaFavoritos.innerHTML = "";

  lerFavoritos().forEach(function (chave) {
    const partes = chave.split("-");
    const lingua = partes[0];
    const numero = partes[1];

    if (listas[lingua] && listas[lingua].dados[numero]) {
      itens.push({ lingua: lingua, numero: numero });
    }
  });

  itens.sort(function (a, b) {
    const tituloA = listas[a.lingua].dados[a.numero].titulo;
    const tituloB = listas[b.lingua].dados[b.numero].titulo;
    return tituloA.localeCompare(tituloB, "pt");
  });

  if (itens.length === 0) {
    const vazio = document.createElement("li");
    vazio.textContent = "Você ainda não marcou nenhum hino.";
    listaFavoritos.appendChild(vazio);
  }

  itens.forEach(function (item) {
    adicionarItem(listaFavoritos, item.lingua, item.numero, "favoritos", true);
  });

  mostrarTela("favoritos");
}

// 11) OS BOTÕES
document.getElementById("btnPt").addEventListener("click", function () {
  busca.value = "";
  mostrarIndice("pt");
});

document.getElementById("btnChokwe").addEventListener("click", function () {
  busca.value = "";
  mostrarIndice("chokwe");
});

document.getElementById("voltarInicio").addEventListener("click", function () {
  mostrarTela("inicio");
});

document.getElementById("voltarHino").addEventListener("click", function () {
  if (telaAnterior === "favoritos") {
    mostrarFavoritos();
  } else {
    mostrarTela(telaAnterior);
  }
});

document.getElementById("btnFavoritos").addEventListener("click", function () {
  busca.value = "";
  mostrarFavoritos();
});

document.getElementById("voltarFavoritos").addEventListener("click", function () {
  mostrarTela("inicio");
});

document.getElementById("btnConfiguracoes").addEventListener("click", function () {
  busca.value = "";
  mostrarTela("configuracoes");
});

document.getElementById("voltarConfiguracoes").addEventListener("click", function () {
  mostrarTela("inicio");
});

// Botão "Falar com o programador": abre a conversa no WhatsApp.
// O número não aparece na tela. 244 é o código de Angola.
const NUMERO_WHATSAPP = "244949635952";
const MENSAGEM_WHATSAPP = "Olá, Fernando! Estou a falar pelo Hinário.";

document.getElementById("linkWhatsapp").href =
  "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(MENSAGEM_WHATSAPP);

document.getElementById("btnSobre").addEventListener("click", function () {
  busca.value = "";
  mostrarTela("sobre");
});

document.getElementById("voltarSobre").addEventListener("click", function () {
  mostrarTela("inicio");
});

btnFavorito.addEventListener("click", alternarFavorito);
btnCompartilhar.addEventListener("click", compartilharHino);

busca.addEventListener("input", function () {
  pesquisar(busca.value);
});

// 12) AO ABRIR O APP: APLICA AS CONFIGURAÇÕES E MOSTRA O INÍCIO
if (!("wakeLock" in navigator)) {
  campos.telaAcesa.disabled = true;
  notaTelaAcesa.textContent = "Este navegador não permite manter a tela acesa.";
}

document.getElementById("sobre").textContent =
  "Hinário IEIA: " + Object.keys(hinosPt).length + " hinos em português e " +
  Object.keys(hinosChokwe).length + " em Chokwe.";

document.getElementById("contagemSobre").textContent =
  Object.keys(hinosPt).length + " hinos em português e " +
  Object.keys(hinosChokwe).length + " em Chokwe.";

aplicarConfig();
mostrarTela("inicio");

// 13) CAPA: aparece ao abrir e some sozinha depois de 3 segundos
// (ou quando a pessoa toca nela)
const capa = document.getElementById("capa");

function fecharCapa() {
  capa.classList.add("some");
  setTimeout(function () {
    capa.hidden = true;
  }, 600);
}

capa.addEventListener("click", fecharCapa);
setTimeout(fecharCapa, 3000);

// 14) APLICATIVO INSTALÁVEL: guarda os arquivos para funcionar sem internet.
// O navegador só aceita isso em endereço seguro (https ou localhost).
// Em outros casos (como abrir o arquivo direto), simplesmente não liga.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").catch(function () {
      // se não der, o hinário continua funcionando normalmente
    });
  });
}
