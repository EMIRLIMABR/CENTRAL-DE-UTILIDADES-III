// ==========================================
// 1. FUNÇÕES AUXILIARES DE CONSTRUÇÃO DO DOM
// ==========================================
function criarElemento(tag, atributos = {}, filhos = []) {
  const el = document.createElement(tag);

  for (const [chave, valor] of Object.entries(atributos)) {
    if (chave === "className") {
      el.className = valor;
    } else if (chave === "textContent") {
      el.textContent = valor;
    } else if (chave.startsWith("on") && typeof valor === "function") {
      el.addEventListener(chave.slice(2).toLowerCase(), valor);
    } else {
      el.setAttribute(chave, valor);
    }
  }

  filhos.forEach((filho) => {
    if (typeof filho === "string") {
      el.appendChild(document.createTextNode(filho));
    } else if (filho instanceof Node) {
      el.appendChild(filho);
    }
  });

  return el;
}

function criarCampo(textoLabel, id, tipo, placeholder, opcoes = {}) {
  const label = criarElemento("label", { for: id, textContent: textoLabel });
  const input = criarElemento("input", {
    type: tipo,
    id: id,
    placeholder: placeholder,
    ...opcoes
  });
  return [label, input];
}

// Helper que cria a estrutura padrão de cada card com 2 colunas (Formulário | Resultado ao lado)
function criarCardFerramenta({ titulo, descricao, elementosForm, idResultado, textoPadraoResultado }) {
  const colunaForm = criarElemento("div", { className: "card-formulario" }, elementosForm);

  const colunaResultado = criarElemento("div", {
    className: "resultado",
    id: idResultado
  }, [
    criarElemento("span", {
      className: "resultado-placeholder",
      textContent: textoPadraoResultado
    })
  ]);

  const corpoLadoALado = criarElemento("div", { className: "card-corpo-dividido" }, [
    colunaForm,
    colunaResultado
  ]);

  return criarElemento("article", { className: "card" }, [
    criarElemento("h3", { textContent: titulo }),
    criarElemento("p", { className: "descricao", textContent: descricao }),
    corpoLadoALado
  ]);
}

// ==========================================
// 2. MONTAGEM DA INTERFACE VIA DOM
// ==========================================
function montarAplicacao() {
  const app = document.getElementById("app");

  // --- HEADER ---
  const header = criarElemento("header", { className: "topo" }, [
    criarElemento("div", { className: "container cabecalho-conteudo" }, [
      criarElemento("img", {
        src: "Logo.jpg.webp",
        alt: "Logo Utility Hub - Central de Utilidades",
        className: "logo-site"
      }),
      criarElemento("div", { className: "cabecalho-texto" }, [
        criarElemento("h1", { textContent: "Central de Utilidades" }),
        criarElemento("p", {
          textContent: "Ferramentas práticas para cálculos financeiros e divisão de gastos no dia a dia."
        })
      ])
    ])
  ]);

  // --- SEÇÃO INTRODUÇÃO ---
  const secaoIntro = criarElemento("section", { className: "introducao" }, [
    criarElemento("h2", { textContent: "Escolha uma ferramenta" }),
    criarElemento("p", {
      textContent: "Preencha os campos à esquerda para visualizar os resultados ao lado."
    })
  ]);

  // --- CARD 1: CALCULADORA DE DESCONTOS ---
  const cardDescontos = criarCardFerramenta({
    titulo: "Calculadora de Descontos",
    descricao: "Descubra o valor economizado e o preço final com desconto.",
    idResultado: "resultado-desconto",
    textoPadraoResultado: "O valor economizado e o preço final aparecerão aqui.",
    elementosForm: [
      ...criarCampo("Preço original (R$)", "preco-original", "number", "Ex: 250.00", {
        step: "0.01",
        min: "0"
      }),
      ...criarCampo("Desconto (%)", "percentual-desconto", "number", "Ex: 15", {
        step: "0.1",
        min: "0",
        max: "100"
      }),
      criarElemento("div", { className: "acoes-grupo" }, [
        criarElemento("button", {
          type: "button",
          textContent: "Calcular Desconto",
          onClick: calcularDesconto
        }),
        criarElemento("button", {
          type: "button",
          className: "btn-limpar",
          textContent: "Limpar",
          onClick: limparDesconto
        })
      ])
    ]
  });

  // --- CARD 2: CALCULADORA DE PARCELAS ---
  const cardParcelas = criarCardFerramenta({
    titulo: "Calculadora de Parcelas",
    descricao: "Calcule o valor mensal de uma compra sem juros.",
    idResultado: "resultado-parcelas",
    textoPadraoResultado: "O valor de cada parcela aparecerá aqui.",
    elementosForm: [
      ...criarCampo("Valor total da compra (R$)", "valor-compra", "number", "Ex: 1200.00", {
        step: "0.01",
        min: "0"
      }),
      ...criarCampo("Número de parcelas", "qtd-parcelas", "number", "Ex: 6", {
        min: "1",
        step: "1"
      }),
      criarElemento("div", { className: "acoes-grupo" }, [
        criarElemento("button", {
          type: "button",
          textContent: "Calcular Parcelas",
          onClick: calcularParcelas
        }),
        criarElemento("button", {
          type: "button",
          className: "btn-limpar",
          textContent: "Limpar",
          onClick: limparParcelas
        })
      ])
    ]
  });

  // --- CARD 3: SIMULADOR DE INVESTIMENTOS ---
  const cardInvestimentos = criarCardFerramenta({
    titulo: "Simulador de Investimentos",
    descricao: "Projete o montante acumulado com juros compostos e aportes mensais.",
    idResultado: "resultado-investimento",
    textoPadraoResultado: "A projeção do total investido, rendimentos e montante aparecerá aqui.",
    elementosForm: [
      ...criarCampo("Valor inicial (R$)", "valor-inicial", "number", "Ex: 1000.00", {
        step: "0.01",
        min: "0"
      }),
      ...criarCampo("Aporte mensal (R$)", "aporte-mensal", "number", "Ex: 200.00", {
        step: "0.01",
        min: "0"
      }),
      ...criarCampo("Taxa de rendimento mensal (%)", "taxa-mensal", "number", "Ex: 0.8", {
        step: "0.01",
        min: "0"
      }),
      ...criarCampo("Tempo (meses)", "meses-investimento", "number", "Ex: 12", {
        min: "1",
        step: "1"
      }),
      criarElemento("div", { className: "acoes-grupo" }, [
        criarElemento("button", {
          type: "button",
          textContent: "Simular",
          onClick: simularInvestimento
        }),
        criarElemento("button", {
          type: "button",
          className: "btn-limpar",
          textContent: "Limpar",
          onClick: limparInvestimento
        })
      ])
    ]
  });

  // --- CARD 4: DIVISOR DE DESPESAS ---
  const cardDespesas = criarCardFerramenta({
    titulo: "Divisor de Despesas",
    descricao: "Adicione gastos e divida igualmente entre os participantes.",
    idResultado: "resultado-despesas",
    textoPadraoResultado: "O valor total e a cota por pessoa aparecerão aqui, automaticamente.",
    elementosForm: [
      criarElemento("div", { className: "linha-despesa" }, [
        criarElemento("input", {
          type: "text",
          id: "descricao-despesa",
          placeholder: "Descrição (ex: Pizza)",
          onKeypress: (e) => { if (e.key === "Enter") adicionarDespesa(); }
        }),
        criarElemento("input", {
          type: "number",
          id: "valor-despesa",
          placeholder: "Valor (R$)",
          step: "0.01",
          min: "0",
          onKeypress: (e) => { if (e.key === "Enter") adicionarDespesa(); }
        }),
        criarElemento("button", {
          type: "button",
          className: "btn-secundario",
          textContent: "+",
          title: "Adicionar despesa à lista",
          onClick: adicionarDespesa
        })
      ]),
      criarElemento("ul", { id: "lista-despesas", className: "lista-despesas" }),
      ...criarCampo("Quantidade de pessoas", "qtd-pessoas", "number", "Ex: 4", {
        min: "1",
        step: "1",
        onInput: () => atualizarDivisaoAutomatica()
      }),
      criarElemento("div", { className: "acoes-grupo" }, [
        criarElemento("button", {
          type: "button",
          textContent: "Salvar no Histórico",
          onClick: () => dividirDespesas(true)
        }),
        criarElemento("button", {
          type: "button",
          textContent: "Consultar Histórico (Duas Últimas Incidências)",
          onClick: consultarHistorico
        }),
        criarElemento("button", {
          type: "button",
          className: "btn-limpar",
          textContent: "Limpar",
          onClick: limparDespesas
        })
      ])
    ]
  });

  // --- GRADE 2x2 & MAIN ---
  const gradeFerramentas = criarElemento("section", { className: "grade-ferramentas" }, [
    cardDescontos,
    cardParcelas,
    cardInvestimentos,
    cardDespesas
  ]);

  const main = criarElemento("main", { className: "container" }, [
    secaoIntro,
    gradeFerramentas
  ]);

  // --- FOOTER ---
  const footer = criarElemento("footer", { className: "rodape" }, [
    criarElemento("div", { className: "container" }, [
      criarElemento("p", { textContent: "© 2026 Emir Lima - Todos os direitos reservados." })
    ])
  ]);

  app.append(header, main, footer);
}

// ==========================================
// 3. FUNÇÕES DE CÁLCULO E LIMPEZA DOM
// ==========================================
let despesas = [];
let historicoDivisoes = JSON.parse(localStorage.getItem("historicoDivisoes")) || [];

function formatarBRL(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// --- 1. Descontos ---
function calcularDesconto() {
  const preco = parseFloat(document.getElementById("preco-original").value);
  const desconto = parseFloat(document.getElementById("percentual-desconto").value);
  const res = document.getElementById("resultado-desconto");

  if (isNaN(preco) || isNaN(desconto) || preco < 0 || desconto < 0 || desconto > 100) {
    res.innerHTML = `<span class="erro">Informe valores válidos para preço e desconto (0 a 100%).</span>`;
    return;
  }

  const economizado = preco * (desconto / 100);
  const final = preco - economizado;

  res.innerHTML = `
    <div class="res-bloco">
      <span class="res-titulo">Resumo do Desconto</span>
      <p>Preço original: <strong>${formatarBRL(preco)}</strong></p>
      <p>Economia (${desconto}%): <strong class="destaque-verde">${formatarBRL(economizado)}</strong></p>
      <p class="res-final">Preço final: <strong>${formatarBRL(final)}</strong></p>
    </div>
  `;
}

function limparDesconto() {
  document.getElementById("preco-original").value = "";
  document.getElementById("percentual-desconto").value = "";
  document.getElementById("resultado-desconto").innerHTML = `
    <span class="resultado-placeholder">O valor economizado e o preço final aparecerão aqui.</span>
  `;
}

// --- 2. Parcelas ---
function calcularParcelas() {
  const valor = parseFloat(document.getElementById("valor-compra").value);
  const parcelas = parseInt(document.getElementById("qtd-parcelas").value, 10);
  const res = document.getElementById("resultado-parcelas");

  if (isNaN(valor) || isNaN(parcelas) || valor <= 0 || parcelas < 1) {
    res.innerHTML = `<span class="erro">Informe um valor e número de parcelas válidos.</span>`;
    return;
  }

  const valorParcela = valor / parcelas;

  res.innerHTML = `
    <div class="res-bloco">
      <span class="res-titulo">Condição de Pagamento</span>
      <p>Total da compra: <strong>${formatarBRL(valor)}</strong></p>
      <p class="res-final">${parcelas}x de <strong>${formatarBRL(valorParcela)}</strong></p>
      <small>Sem acréscimo de juros</small>
    </div>
  `;
}

function limparParcelas() {
  document.getElementById("valor-compra").value = "";
  document.getElementById("qtd-parcelas").value = "";
  document.getElementById("resultado-parcelas").innerHTML = `
    <span class="resultado-placeholder">O valor de cada parcela aparecerá aqui.</span>
  `;
}

// --- 3. Investimentos ---
function simularInvestimento() {
  const inicial = parseFloat(document.getElementById("valor-inicial").value) || 0;
  const aporte = parseFloat(document.getElementById("aporte-mensal").value) || 0;
  const taxa = (parseFloat(document.getElementById("taxa-mensal").value) || 0) / 100;
  const meses = parseInt(document.getElementById("meses-investimento").value, 10);
  const res = document.getElementById("resultado-investimento");

  if (isNaN(meses) || meses < 1 || inicial < 0 || aporte < 0 || taxa < 0) {
    res.innerHTML = `<span class="erro">Informe valores válidos e o tempo em meses (mínimo 1).</span>`;
    return;
  }

  let montante = inicial;
  for (let i = 0; i < meses; i++) {
    montante = montante * (1 + taxa) + aporte;
  }

  const totalInvestido = inicial + aporte * meses;
  const juros = montante - totalInvestido;

  res.innerHTML = `
    <div class="res-bloco">
      <span class="res-titulo">Projeção (${meses} meses)</span>
      <p>Total investido: <strong>${formatarBRL(totalInvestido)}</strong></p>
      <p>Rendimento: <strong class="destaque-verde">+${formatarBRL(juros)}</strong></p>
      <p class="res-final">Montante final: <strong>${formatarBRL(montante)}</strong></p>
    </div>
  `;
}

function limparInvestimento() {
  document.getElementById("valor-inicial").value = "";
  document.getElementById("aporte-mensal").value = "";
  document.getElementById("taxa-mensal").value = "";
  document.getElementById("meses-investimento").value = "";
  document.getElementById("resultado-investimento").innerHTML = `
    <span class="resultado-placeholder">A projeção do total investido, rendimentos e montante aparecerá aqui.</span>
  `;
}

// --- 4. Divisor de Despesas ---
function adicionarDespesa() {
  const descInput = document.getElementById("descricao-despesa");
  const valorInput = document.getElementById("valor-despesa");
  const res = document.getElementById("resultado-despesas");

  const descricao = descInput.value.trim();
  const valor = parseFloat(valorInput.value);

  if (!descricao || isNaN(valor) || valor <= 0) {
    res.innerHTML = `<span class="erro">Preencha uma descrição e um valor maior que zero para adicionar.</span>`;
    if (!descricao) descInput.focus();
    else valorInput.focus();
    return;
  }

  despesas.push({ descricao, valor });
  descInput.value = "";
  valorInput.value = "";
  descInput.focus();

  renderizarListaDespesas();
  atualizarDivisaoAutomatica();
}

function removerDespesa(indice) {
  despesas.splice(indice, 1);
  renderizarListaDespesas();
  atualizarDivisaoAutomatica();
}

function renderizarListaDespesas() {
  const lista = document.getElementById("lista-despesas");
  lista.innerHTML = "";

  despesas.forEach((item, index) => {
    const li = criarElemento("li", {}, [
      criarElemento("span", {
        textContent: `${item.descricao}: ${formatarBRL(item.valor)}`
      }),
      criarElemento("button", {
        type: "button",
        className: "btn-remover-item",
        textContent: "✕",
        title: "Remover item",
        onClick: () => removerDespesa(index)
      })
    ]);
    lista.appendChild(li);
  });
}

function atualizarDivisaoAutomatica() {
  const pessoasVal = document.getElementById("qtd-pessoas").value;
  const res = document.getElementById("resultado-despesas");

  if (despesas.length === 0) {
    res.innerHTML = `<span class="resultado-placeholder">O valor total e a cota por pessoa aparecerão aqui.</span>`;
    return;
  }

  const total = despesas.reduce((acc, item) => acc + item.valor, 0);
  const pessoas = parseInt(pessoasVal, 10);

  if (!pessoasVal || isNaN(pessoas) || pessoas < 1) {
    res.innerHTML = `
      <div class="res-bloco">
        <span class="res-titulo">Resumo Parcial (${despesas.length} ${despesas.length === 1 ? "item" : "itens"})</span>
        <p>Total acumulado: <strong>${formatarBRL(total)}</strong></p>
        <small>Informe a quantidade de pessoas para ver o valor por participante.</small>
      </div>
    `;
    return;
  }

  dividirDespesas(false);
}

function dividirDespesas(salvarNoHistorico = false) {
  const pessoas = parseInt(document.getElementById("qtd-pessoas").value, 10);
  const res = document.getElementById("resultado-despesas");

  if (despesas.length === 0 || isNaN(pessoas) || pessoas < 1) {
    res.innerHTML = `<span class="erro">Adicione despesas e informe a quantidade de pessoas.</span>`;
    return;
  }

  const total = despesas.reduce((acc, item) => acc + item.valor, 0);
  const porPessoa = total / pessoas;

  res.innerHTML = `
    <div class="res-bloco">
      <span class="res-titulo">Rateio (${despesas.length} ${despesas.length === 1 ? "item" : "itens"})</span>
      <p>Total gasto: <strong>${formatarBRL(total)}</strong></p>
      <p>Participantes: <strong>${pessoas} ${pessoas === 1 ? "pessoa" : "pessoas"}</strong></p>
      <p class="res-final">Por pessoa: <strong>${formatarBRL(porPessoa)}</strong></p>
    </div>
  `;

  if (salvarNoHistorico) {
    historicoDivisoes.unshift({
      data: new Date().toLocaleString("pt-BR"),
      total: formatarBRL(total),
      pessoas,
      porPessoa: formatarBRL(porPessoa)
    });
    historicoDivisoes = historicoDivisoes.slice(0, 4);
    localStorage.setItem("historicoDivisoes", JSON.stringify(historicoDivisoes));
  }
}

function consultarHistorico() {
  const ultimasDuas = historicoDivisoes.slice(0, 2);
  if (ultimasDuas.length === 0) {
    alert("Nenhuma divisão registrada no histórico.");
    return;
  }

  const texto = ultimasDuas
    .map((h, i) => `${i + 1}. [${h.data}] Total: ${h.total} | ${h.pessoas} pessoas (${h.porPessoa}/cada)`)
    .join("\n");

  alert("Últimas divisões:\n\n" + texto);
}

function limparDespesas() {
  despesas = [];
  renderizarListaDespesas();
  document.getElementById("descricao-despesa").value = "";
  document.getElementById("valor-despesa").value = "";
  document.getElementById("qtd-pessoas").value = "";
  document.getElementById("resultado-despesas").innerHTML = `
    <span class="resultado-placeholder">O valor total e a cota por pessoa aparecerão aqui.</span>
  `;
}

document.addEventListener("DOMContentLoaded", montarAplicacao);