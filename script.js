// ===== Central de Utilidades - Etapa 3 (DOM, eventos e formulários) =====

// ---------- Funções reaproveitadas das etapas anteriores ----------
function calcularPrecoFinal(preco, percentual) {
  return preco - (preco * percentual) / 100;
}
function calcularParcela(total, quantidade) {
  return total / quantidade;
}
function simularInvestimento(inicial, aporte, taxa, meses) {
  let saldo = inicial;
  for (let mes = 1; mes <= meses; mes++) {
    saldo = saldo * (1 + taxa / 100);
    saldo = saldo + aporte;
  }
  return saldo;
}
function criarDespesa(descricao, valor) {
  return { descricao: descricao, valor: valor };
}
function calcularTotal(despesas) {
  let total = 0;
  for (const despesa of despesas) total += despesa.valor;
  return total;
}

// ---------- Utilitários de interface ----------
const formatarMoeda = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// "1.200,50" / "1200,50" / "1200.50" -> número (NaN se inválido)
function lerCampo(input) {
  let t = input.value.trim().replace(/\s/g, "");
  if (t === "") return NaN;
  if (t.includes(",")) t = t.replace(/\./g, "").replace(",", ".");
  return Number(t);
}

function mostrarErro(elemento, mensagem, campos = []) {
  elemento.textContent = mensagem;
  campos.forEach((c) => c.classList.toggle("invalido", mensagem !== ""));
}

// Monta o cartão de resultado. linhas: [rótulo, valor, classe?]
function renderizarResultado(container, titulo, linhas, notas = []) {
  container.innerHTML = "";
  const h = document.createElement("p");
  h.className = "res-titulo";
  h.textContent = "✔ " + titulo;
  container.appendChild(h);
  for (const [rotulo, valor, classe] of linhas) {
    const div = document.createElement("div");
    div.className = "res-linha " + (classe || "");
    const a = document.createElement("span");
    const b = document.createElement("span");
    a.textContent = rotulo;
    b.textContent = valor;
    div.append(a, b);
    container.appendChild(div);
  }
  if (notas.length > 0) {
    const nota = document.createElement("div");
    nota.className = "res-nota";
    nota.textContent = notas[0];
    if (notas.length > 1) {
      const ul = document.createElement("ul");
      notas.slice(1).forEach((n) => {
        const li = document.createElement("li");
        li.textContent = n;
        ul.appendChild(li);
      });
      nota.appendChild(ul);
    }
    container.appendChild(nota);
  }
}

// ---------- Navegação entre início e ferramentas ----------
const vistaInicio = document.getElementById("vista-inicio");
const vistaFerramenta = document.getElementById("vista-ferramenta");

function abrirFerramenta(id) {
  vistaInicio.hidden = true;
  vistaFerramenta.hidden = false;
  document.querySelectorAll(".ferramenta").forEach((s) => (s.hidden = s.id !== id));
  window.scrollTo(0, 0);
}
function mostrarInicio() {
  vistaFerramenta.hidden = true;
  vistaInicio.hidden = false;
}
document.querySelectorAll("[data-abrir]").forEach((btn) =>
  btn.addEventListener("click", () => abrirFerramenta(btn.dataset.abrir))
);
document.querySelectorAll("[data-voltar]").forEach((el) =>
  el.addEventListener("click", mostrarInicio) // o href âncora cuida da rolagem
);

// Janela "Sobre"
const dialogoSobre = document.getElementById("dlg-sobre");
document.getElementById("link-sobre").addEventListener("click", (e) => {
  e.preventDefault();
  dialogoSobre.showModal();
});
document.getElementById("fechar-sobre").addEventListener("click", () => dialogoSobre.close());

// ---------- a) Descontos ----------
(function () {
  const secao = document.getElementById("descontos");
  const form = secao.querySelector("form");
  const erro = secao.querySelector(".erro");
  const saida = secao.querySelector(".resultado");
  const preco = document.getElementById("desc-preco");
  const perc = document.getElementById("desc-perc");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const p = lerCampo(preco), d = lerCampo(perc);
    if (isNaN(p) || p <= 0) return erroEResetar("Informe um preço maior que zero.", [preco]);
    if (isNaN(d) || d < 0 || d > 100) return erroEResetar("O desconto deve estar entre 0 e 100.", [perc]);
    mostrarErro(erro, "", [preco, perc]);
    const final = calcularPrecoFinal(p, d);
    renderizarResultado(saida, "Resultado", [
      ["Preço original:", formatarMoeda(p)],
      ["Desconto (" + d.toLocaleString("pt-BR") + "%):", formatarMoeda(p - final)],
      ["Valor economizado:", formatarMoeda(p - final), "verde"],
      ["Preço final:", formatarMoeda(final), "destaque"],
    ]);
  });
  function erroEResetar(msg, campos) {
    mostrarErro(erro, msg, campos);
    saida.innerHTML = "";
  }
})();

// ---------- b) Parcelas ----------
(function () {
  const secao = document.getElementById("parcelas");
  const form = secao.querySelector("form");
  const erro = secao.querySelector(".erro");
  const saida = secao.querySelector(".resultado");
  const total = document.getElementById("parc-total");
  const qtd = document.getElementById("parc-qtd");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const t = lerCampo(total), n = lerCampo(qtd);
    saida.innerHTML = "";
    if (isNaN(t) || t <= 0) return mostrarErro(erro, "Informe um valor de compra maior que zero.", [total]);
    if (isNaN(n) || !Number.isInteger(n) || n < 1) return mostrarErro(erro, "A quantidade de parcelas deve ser um número inteiro de 1 em diante.", [qtd]);
    mostrarErro(erro, "", [total, qtd]);
    renderizarResultado(saida, "Resultado", [
      ["Valor total:", formatarMoeda(t)],
      ["Quantidade de parcelas:", String(n)],
      ["Valor de cada parcela:", formatarMoeda(calcularParcela(t, n)), "destaque"],
    ]);
  });
})();

// ---------- c) Investimentos ----------
(function () {
  const secao = document.getElementById("investimentos");
  const form = secao.querySelector("form");
  const erro = secao.querySelector(".erro");
  const saida = secao.querySelector(".resultado");
  const ini = document.getElementById("inv-inicial");
  const apo = document.getElementById("inv-aporte");
  const taxa = document.getElementById("inv-taxa");
  const mes = document.getElementById("inv-meses");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const vi = lerCampo(ini), va = lerCampo(apo), vt = lerCampo(taxa), vm = lerCampo(mes);
    saida.innerHTML = "";
    if (isNaN(vi) || vi < 0) return mostrarErro(erro, "O investimento inicial deve ser zero ou maior.", [ini]);
    if (isNaN(va) || va < 0) return mostrarErro(erro, "O aporte mensal deve ser zero ou maior.", [apo]);
    if (isNaN(vt) || vt < 0) return mostrarErro(erro, "A taxa de rendimento deve ser zero ou maior.", [taxa]);
    if (isNaN(vm) || !Number.isInteger(vm) || vm < 1) return mostrarErro(erro, "O período deve ser um número inteiro de meses (mínimo 1).", [mes]);
    mostrarErro(erro, "", [ini, apo, taxa, mes]);

    const saldo = simularInvestimento(vi, va, vt, vm);
    const investido = vi + va * vm;
    renderizarResultado(saida, "Resultado da simulação", [
      ["Saldo final:", formatarMoeda(saldo), "destaque"],
      ["Total investido:", formatarMoeda(investido)],
      ["Rendimento obtido:", formatarMoeda(saldo - investido), "verde"],
    ], [
      "Investimento inicial: " + formatarMoeda(vi),
      "Aportes (" + vm + " meses): " + formatarMoeda(va * vm),
      "Taxa de rendimento: " + vt.toLocaleString("pt-BR") + "% ao mês",
    ]);
  });
})();

// ---------- d) Divisor de despesas ----------
(function () {
  const despesas = []; // array de objetos {descricao, valor}
  const form = document.getElementById("form-despesa");
  const desc = document.getElementById("desp-desc");
  const valor = document.getElementById("desp-valor");
  const erro = form.querySelector(".erro");
  const lista = document.getElementById("lista-despesas");
  const pessoas = document.getElementById("desp-pessoas");
  const erroPessoas = document.getElementById("erro-pessoas");
  const saida = document.getElementById("resultado-despesas");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = lerCampo(valor);
    const d = desc.value.trim();
    if (d === "") return mostrarErro(erro, "Informe uma descrição para a despesa.", [desc]);
    if (isNaN(v) || v <= 0) return mostrarErro(erro, "Informe um valor maior que zero.", [valor]);
    mostrarErro(erro, "", [desc, valor]);
    despesas.push(criarDespesa(d, v));
    desc.value = "";
    valor.value = "";
    desc.focus();
    atualizar();
  });

  pessoas.addEventListener("input", atualizar);

  function removerDespesa(indice) {
    despesas.splice(indice, 1);
    atualizar();
  }

  function renderizarLista() {
    lista.innerHTML = "";
    if (despesas.length === 0) {
      const li = document.createElement("li");
      li.className = "vazio";
      li.textContent = "Nenhuma despesa adicionada ainda.";
      lista.appendChild(li);
      return;
    }
    despesas.forEach((item, i) => {
      const li = document.createElement("li");
      const nome = document.createElement("span");
      nome.className = "nome";
      nome.textContent = item.descricao;
      const val = document.createElement("span");
      val.textContent = formatarMoeda(item.valor);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "remover";
      btn.textContent = "Remover";
      btn.setAttribute("aria-label", "Remover " + item.descricao);
      btn.addEventListener("click", () => removerDespesa(i));
      li.append(nome, val, btn);
      lista.appendChild(li);
    });
  }

  function atualizar() {
    renderizarLista();
    saida.innerHTML = "";
    const n = lerCampo(pessoas);
    const valido = !isNaN(n) && Number.isInteger(n) && n >= 1;
    mostrarErro(erroPessoas, valido ? "" : "A quantidade de pessoas deve ser um número inteiro de 1 em diante.", [pessoas]);
    if (!valido || despesas.length === 0) return;

    const total = calcularTotal(despesas);
    renderizarResultado(saida, "Resultado", [
      ["Total das despesas:", formatarMoeda(total)],
      ["Quantidade de pessoas:", String(n)],
      ["Valor por pessoa:", formatarMoeda(total / n), "destaque"],
    ], ["Detalhamento das despesas:"].concat(
      despesas.map((x) => x.descricao + ": " + formatarMoeda(x.valor))
    ));
  }

  atualizar();
})();
