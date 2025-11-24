const LIMITE_ITENS = 5000;
const produtos = [
  //Gel sem TPO/Hemma
  //Pré-venda - Entrega a partir de 15/12/2025
  //*Consulte Valores da linha com TPO/Hemma
  { id: 111, nome: "Sachê Classic Cover - Sem TPO 14g", categoria: "Gel SEM TPO/HEMA", preco: 18.90, min: 12, disponivel: true, imagem: "classic-cover.webp" },
  { id: 113, nome: "Sachê Classic Nude - Sem TPO 14g", categoria: "Gel SEM TPO/HEMA", preco: 18.90, min: 12, disponivel: true, imagem: "classic-nude.webp" },
  { id: 114, nome: "Sachê Classic Clear - Sem TPO 14g", categoria: "Gel SEM TPO/HEMA", preco: 18.90, min: 12, disponivel: true, imagem: "classic-clear.webp" },
  { id: 112, nome: "Sachê Classic Blanc - Sem TPO 14g", categoria: "Gel SEM TPO/HEMA", preco: 18.90, min: 12, disponivel: true, imagem: "classic-blanc.webp" },
  { id: 115, nome: "Sachê Classic Crystal - Sem TPO 14g", categoria: "Gel SEM TPO/HEMA", preco: 18.90, min: 12, disponivel: true, imagem: "classic-crystal.webp" },
  { id: 116, nome: "Sachê Classic Pink - Sem TPO 14g", categoria: "Gel SEM TPO/HEMA", preco: 18.90, min: 12, disponivel: true, imagem: "classic-pink.webp" },

  ///Gel Base 
  { id: 5, nome: "Gel Base Clear Sachê", categoria: "Gel Base | SEM TPO", preco: 16.44, min: 12, disponivel: true, imagem: "gel_base_clear_sache.webp" },
  { id: 6, nome: "Gel Base Pink Sachê", categoria: "Gel Base | SEM TPO", preco: 16.44, min: 12, disponivel: true, imagem: "gel-base-pink.webp" },

  //Gel Classic
  { id: 11, nome: "Sachê Classic Cover 14g", categoria: "Gel Classic | Black Vòlia", preco: 8, min: 12, disponivel: true, imagem: "classic-cover.webp" },
  { id: 90, nome: "Blister Classic Cover 24g", categoria: "Gel Classic | Black Vòlia", preco: 12, min: 6, disponivel: true, imagem: "blister-classic-cover.webp" },
  { id: 28, nome: "Sachê Classic Cover 34g", categoria: "Gel Classic | Black Vòlia", preco: 14, min: 12, disponivel: false, imagem: "classic-cover34g.webp" },
  { id: 13, nome: "Sachê Classic Nude 14g", categoria: "Gel Classic | Black Vòlia", preco: 8, min: 12, disponivel: true, imagem: "classic-nude.webp" },
  { id: 91, nome: "Blister Classic Nude 24g", categoria: "Gel Classic | Black Vòlia", preco: 12, min: 6, disponivel: true, imagem: "blister-classic-nude.webp" },
  { id: 27, nome: "Sachê Classic Nude 34g", categoria: "Gel Classic | Black Vòlia", preco: 14, min: 12, disponivel: false, imagem: "classic-nude34g.webp" },
  { id: 14, nome: "Sachê Classic Clear 14g", categoria: "Gel Classic | Black Vòlia", preco: 8, min: 12, disponivel: true, imagem: "classic-clear.webp" },
  { id: 92, nome: "Blister Classic Clear 24g", categoria: "Gel Classic | Black Vòlia", preco: 12, min: 6, disponivel: true, imagem: "blister-classic-clear.webp" },
  { id: 26, nome: "Sachê Classic Clear 34g", categoria: "Gel Classic | Black Vòlia", preco: 14, min: 12, disponivel: false, imagem: "classic-clear34g.webp" },
  { id: 12, nome: "Sachê Classic Blanc 14g", categoria: "Gel Classic | Black Vòlia", preco: 8, min: 12, disponivel: true, imagem: "classic-blanc.webp" },
  { id: 15, nome: "Sachê Classic Crystal 14g", categoria: "Gel Classic | Black Vòlia", preco: 8, min: 12, disponivel: true, imagem: "classic-crystal.webp" },
  { id: 16, nome: "Sachê Classic Pink 14g", categoria: "Gel Classic | Black Vòlia", preco: 8, min: 12, disponivel: true, imagem: "classic-pink.webp" },
  { id: 17, nome: "Sachê Classic Blush 14g", categoria: "Gel Classic | Black Vòlia", preco: 8, min: 12, disponivel: false, imagem: "classic-blush.webp" },

  //Gel Control
  { id: 18, nome: "Sachê Control Cover 14g", categoria: "Gel Control | Black Vòlia", preco: 8, min: 12, disponivel: false, imagem: "control-cover.webp" },
  { id: 21, nome: "Sachê Control Nude 14g", categoria: "Gel Control | Black Vòlia", preco: 8, min: 12, disponivel: true, imagem: "control-nude.webp" },
  { id: 19, nome: "Sachê Control Pink 14g", categoria: "Gel Control | Black Vòlia", preco: 8, min: 12, disponivel: true, imagem: "control-pink.webp" },
  { id: 20, nome: "Sachê Control White 14g", categoria: "Gel Control | Black Vòlia", preco: 8, min: 12, disponivel: true, imagem: "control-white.webp" },

  //Gel Hybrid
  { id: 95, nome: "Sachê Gel Hybrid Cover 14g", categoria: "Gel Hybrid | Black Vòlia", preco: 8, min: 6, disponivel: false, imagem: "hybrid-cover14.webp" },
  { id: 93, nome: "Blister Gel Hybrid Cover 24g", categoria: "Gel Hybrid | Black Vòlia", preco: 12, min: 6, disponivel: true, imagem: "blister-hybrid-cover.webp" },
  { id: 29, nome: "Sachê Gel Hybrid Cover 34g", categoria: "Gel Hybrid | Black Vòlia", preco: 14, min: 12, disponivel: false, imagem: "hybrid-cover.webp" },
  { id: 94, nome: "Sachê Gel Hybrid Nude 14g", categoria: "Gel Hybrid | Black Vòlia", preco: 8, min: 6, disponivel: true, imagem: "hybrid-nude14.webp" },
  { id: 96, nome: "Blister Gel Hybrid Nude 24g", categoria: "Gel Hybrid | Black Vòlia", preco: 12, min: 6, disponivel: true, imagem: "blister-hybrid-nude.webp" },
  { id: 30, nome: "Sachê Gel Hybrid Nude 34g", categoria: "Gel Hybrid | Black Vòlia", preco: 14, min: 12, disponivel: false, imagem: "hybrid-nude.webp" },

  //Gel Glitter | Hard
  { id: 85, nome: "Sachê Gel Diamond Glitter Aurora 14g", categoria: "Gel Glitter | Hard | Black Vòlia", preco: 8, min: 12, disponivel: true, imagem: "diamond-aurora.webp" },
  { id: 86, nome: "Sachê Gel Diamond Glitter Sunshine 14g", categoria: "Gel Glitter | Hard | Black Vòlia", preco: 8, min: 12, disponivel: true, imagem: "diamond-sunshine.webp" },
  { id: 22, nome: "Sachê Hard Blanc 14g", categoria: "Gel Glitter | Hard | Black Vòlia", preco: 8, min: 12, disponivel: true, imagem: "hard-blanc.webp" },
  { id: 23, nome: "Sachê Hard Pink 14g", categoria: "Gel Glitter | Hard | Black Vòlia", preco: 8, min: 12, disponivel: true, imagem: "hard-pink.webp" },


  //Preparadores
  { id: 7, nome: "Prep Spray Frasco", categoria: "Preparadores", preco: 20.3, min: 12, disponivel: true, imagem: "Prep-Nail-Spray-Frasco.webp" },
  { id: 8, nome: "Prep Spray Refil", categoria: "Preparadores", preco: 13.2, min: 16, disponivel: false, imagem: "Prep-Nail-Spray-Sache.webp" },
  { id: 1, nome: "Desidrat Frasco", categoria: "Preparadores", preco: 8.5, min: 12, disponivel: true, imagem: "desidrat_frasco.webp" },
  { id: 10, nome: "Primer Adesivador Frasco", categoria: "Preparadores", preco: 8.5, min: 12, disponivel: true, imagem: "primer-adesivador.webp" },
  { id: 9, nome: "Primer Ácido Frasco", categoria: "Preparadores", preco: 9.5, min: 12, disponivel: true, imagem: "primer_acido.webp" },
  { id: 3, nome: "Fibra em rolo", categoria: "Preparadores", preco: 10.1, min: 12, disponivel: true, imagem: "fibra-vidro.webp" },

  //Top Coat
  { id: 51, nome: "Top Coat Brilho Clear Frasco 9g", categoria: "Top Coat | SEM TPO", preco: 22.20, min: 12, disponivel: true, imagem: "top-coat-clear.webp" },
  { id: 52, nome: "Top Coat Gold Frasco 9g", categoria: "Top Coat | SEM TPO", preco: 22.20, min: 12, disponivel: true, imagem: "top-coat-gold.webp" },
  { id: 53, nome: "Top Coat Silver Frasco 9g", categoria: "Top Coat | SEM TPO", preco: 22.20, min: 12, disponivel: true, imagem: "Top-Coat-Silver.webp" },
  { id: 54, nome: "Top Coat Pink Frasco 9g", categoria: "Top Coat | SEM TPO", preco: 22.20, min: 12, disponivel: true, imagem: "Top-Coat-Pink.webp" },
  { id: 55, nome: "Top Coat Cover Frasco 9g", categoria: "Top Coat | SEM TPO", preco: 22.20, min: 12, disponivel: true, imagem: "top-coat-cover.webp" },
  { id: 56, nome: "Top Coat Blanc Frasco 9g", categoria: "Top Coat | SEM TPO", preco: 22.20, min: 12, disponivel: true, imagem: "top-coat-blanc.webp" },
  { id: 57, nome: "Top Coat Eggshell Matte Frasco 9g", categoria: "Top Coat | SEM TPO", preco: 22.20, min: 12, disponivel: true, imagem: "top-coat-eggshell-matte.webp" },
  { id: 61, nome: "Top Coat Eggshell Silver Frasco 9g", categoria: "Top Coat | SEM TPO", preco: 22.20, min: 12, disponivel: true, imagem: "top-coat-eggshell-silver.webp" },
  { id: 58, nome: "Top Coat Butterfly Pink Frasco 9g", categoria: "Top Coat | SEM TPO", preco: 22.20, min: 6, disponivel: true, imagem: "top-coat-butterfly-pink.webp" },
  { id: 59, nome: "Top Coat Rosé Gold Frasco 9g", categoria: "Top Coat | SEM TPO", preco: 22.20, min: 6, disponivel: false, imagem: "top-coat-rose-gold.webp" },
  { id: 60, nome: "Top Coat White Glow Frasco 9g", categoria: "Top Coat | SEM TPO", preco: 22.20, min: 6, disponivel: false, imagem: "top-coat-white-glow.webp" },


  //Top Coat Sachê
  { id: 45, nome: "Top Coat Brilho Clear Sachê 9g ", categoria: "Top Coat Sachê | SEM TPO", preco: 17.40, min: 12, disponivel: false, imagem: "Top-Coat-Clear-Sache.webp" },
  { id: 46, nome: "Top Coat Silver Sachê 9g ", categoria: "Top Coat Sachê | SEM TPO", preco: 17.40, min: 12, disponivel: true, imagem: "Top-Coat-Silver-Sache.webp" },
  { id: 47, nome: "Top Coat Gold Sachê 9g ", categoria: "Top Coat Sachê | SEM TPO", preco: 17.40, min: 12, disponivel: true, imagem: "Top-Coat-Gold-Sache.webp" },
  { id: 48, nome: "Top Coat Pink Sachê 9g ", categoria: "Top Coat Sachê | SEM TPO", preco: 17.40, min: 12, disponivel: true, imagem: "Top-Coat-Pink-Sache.webp" },
  { id: 49, nome: "Top Coat Cover Sachê 9g ", categoria: "Top Coat Sachê | SEM TPO", preco: 17.40, min: 12, disponivel: true, imagem: "top-coat-cover-sache.webp" },
  { id: 50, nome: "Top Coat Blanc Sachê 9g ", categoria: "Top Coat Sachê | SEM TPO", preco: 17.40, min: 12, disponivel: false, imagem: "top-coat-blanc-sache.webp" },

  //Finalizadores
  { id: 65, nome: "Óleo De Parfum 10ml", categoria: "Finalizadores", preco: 9.50, min: 12, disponivel: true, imagem: "oleo-de-parfum.webp" },
  
  //Pote Eco
  { id: 70, nome: "Pote Eco Rosa 30g", categoria: "Pote Eco", preco: 4.60, min: 12, disponivel: true, imagem: "pote-eco-rosa.webp" },
  { id: 75, nome: "Pote Eco Rosa 30g", categoria: "Pote Eco", preco: 3.90, min: 120, disponivel: true, imagem: "pote-eco-rosa.webp" },
  { id: 71, nome: "Pote Eco Lilás 30g", categoria: "Pote Eco", preco: 4.60, min: 12, disponivel: true, imagem: "pote-eco-lilas.webp" },
  { id: 76, nome: "Pote Eco Lilás 30g", categoria: "Pote Eco", preco: 3.90, min: 120, disponivel: true, imagem: "pote-eco-lilas.webp" },
  { id: 69, nome: "Pote Eco Azul 30g", categoria: "Pote Eco", preco: 4.60, min: 12, disponivel: true, imagem: "pote-eco-azul.webp" },
  { id: 74, nome: "Pote Eco Azul 30g", categoria: "Pote Eco", preco: 3.90, min: 120, disponivel: true, imagem: "pote-eco-azul.webp" },
  { id: 68, nome: "Pote Eco Verde 30g", categoria: "Pote Eco", preco: 4.60, min: 12, disponivel: true, imagem: "pote-eco-verde.webp" },
  { id: 73, nome: "Pote Eco Verde 30g", categoria: "Pote Eco", preco: 3.90, min: 120, disponivel: true, imagem: "pote-eco-verde.webp" },
  { id: 67, nome: "Pote Eco Laranja 30g", categoria: "Pote Eco", preco: 4.60, min: 12, disponivel: true, imagem: "pote-eco-laranja.webp" },
  { id: 72, nome: "Pote Eco Laranja 30g", categoria: "Pote Eco", preco: 3.90, min: 120, disponivel: true, imagem: "pote-eco-laranja.webp" },

  //Frascos
  { id: 77, nome: "Frasco Pet Lilás 60ml - Monomer", categoria: "Frascos", preco: 2.90, min: 60, disponivel: true, imagem: "Frasco-Eco-Monomer.webp" },
  { id: 78, nome: "Frasco Silk 10ml Eco Rosa", categoria: "Frascos", preco: 2.85, min: 24, disponivel: true, imagem: "frasco-silk-rosa.webp" },
  { id: 79, nome: "Frasco Silk 10ml Eco Azul (Pincel Curto)", categoria: "Frascos", preco: 2.85, min: 24, disponivel: true, imagem: "frasco-silk-azul.webp" },

  //Lixas
  { id: 80, nome: "Lixa 100", categoria: "Lixas", preco: 2.50, min: 24, disponivel: false, imagem: "Lixa-100.webp" },
  { id: 81, nome: "Lixa 150", categoria: "Lixas", preco: 2.50, min: 24, disponivel: true, imagem: "Lixa-150.webp" },
  { id: 82, nome: "Lixa 180", categoria: "Lixas", preco: 2.50, min: 24, disponivel: false, imagem: "Lixa-180.webp" },
  { id: 83, nome: "Lixa 220", categoria: "Lixas", preco: 2.50, min: 24, disponivel: true, imagem: "Lixa-220.webp" },
  { id: 84, nome: "Lixa Slim 120/150", categoria: "Lixas", preco: 2.50, min: 24, disponivel: false, imagem: "Lixa-Slim-120_150.webp" },

  //Acrílico
  { id: 31, nome: "Monomer Frasco 240 ml", categoria: "Acrílico", preco: 45.90, min: 8, disponivel: false, imagem: "monomer-frasco.webp" },
  { id: 32, nome: "Monomer Sachê 30ml", categoria: "Acrílico", preco: 12.45, min: 12, disponivel: false, imagem: "monomer-sache.webp" },
  { id: 33, nome: "Pó Acrílico Sachê Super Clear 30g", categoria: "Acrílico", preco: 18.45, min: 12, disponivel: true, imagem: "super-clear.webp" },
  { id: 34, nome: "Pó Acrílico Sachê Super Branco 30g", categoria: "Acrílico", preco: 18.45, min: 12, disponivel: true, imagem: "super-branco.webp" },
  { id: 35, nome: "Pó Acrílico Sachê Cover Pink 30g", categoria: "Acrílico", preco: 18.45, min: 12, disponivel: true, imagem: "cover-pink.webp" },
  { id: 36, nome: "Pó Acrílico Sachê Cover Nude 30g", categoria: "Acrílico", preco: 18.45, min: 12, disponivel: true, imagem: "cover-nude.webp" },
  { id: 37, nome: "Pó Acrílico Sachê Cover Baby 30g", categoria: "Acrílico", preco: 18.45, min: 12, disponivel: true, imagem: "cover-baby.webp" },
  { id: 38, nome: "Pó Acrílico Sachê Cover Rosé 30g", categoria: "Acrílico", preco: 18.45, min: 12, disponivel: true, imagem: "cover-rose.webp" },
  { id: 39, nome: "Pote Pó Acrílico Com Glitter Goyave Shine 20g", categoria: "Acrílico", preco: 22.45, min: 6, disponivel: true, imagem: "goyave-shine.webp" },
  { id: 40, nome: "Pote Pó Acrílico Com Glitter Pink Shine 20g", categoria: "Acrílico", preco: 22.45, min: 6, disponivel: true, imagem: "pink-shine.webp" },
  { id: 41, nome: "Pote Pó Acrílico Com Glitter Baby Shine 20g", categoria: "Acrílico", preco: 22.45, min: 6, disponivel: true, imagem: "baby-shine.webp" },
  { id: 42, nome: "Pote Pó Acrílico Com Glitter Nude Shine 20g", categoria: "Acrílico", preco: 22.45, min: 6, disponivel: true, imagem: "nude-shine.webp" },
  { id: 43, nome: "Pote Pó Acrílico Com Glitter Natural Shine 20g", categoria: "Acrílico", preco: 22.45, min: 6, disponivel: true, imagem: "natural-shine.webp" },
  { id: 44, nome: "Pote Pó Acrílico Com Glitter Blanc Shine 20g", categoria: "Acrílico", preco: 22.45, min: 6, disponivel: true, imagem: "blanc-shine.webp" }

];


let carrinho = [];

function renderizarProdutos() {
  const container = document.getElementById("produtosContainer");
  container.innerHTML = "";

  const categorias = [...new Set(produtos.map(p => p.categoria))];
  categorias.forEach(cat => {
    const titulo = document.createElement("h2");
    titulo.className = "cat-title";
    titulo.innerText = cat.charAt(0).toUpperCase() + cat.slice(1).replace("-", " ");
    container.appendChild(titulo);

    // --- Subtítulo exclusivo para a categoria Gel sem TPO/Hemma ---
if (cat === "Gel SEM TPO/HEMA") {
    const legenda = document.createElement("p");
    legenda.className = "cat-subtitle";
    legenda.innerHTML = `
      <strong>Pré-venda — Entrega a partir de 15/12/2025</strong><br>
      <span style="font-size: 13px;">*Consulte valores da linha atual</span>
    `;
    container.appendChild(legenda);
}

// --- Subtítulo exclusivo para a categoriaS DE Gel COM TPO ---
if (cat === "Gel Classic | Black Vòlia" || cat === "Gel Control | Black Vòlia" || cat === "Gel Hybrid | Black Vòlia" || cat === "Gel Glitter | Hard | Black Vòlia") {
    const legenda = document.createElement("p");
    legenda.className = "cat-subtitle";
    legenda.innerHTML = `
      <strong>Linha com TPO</strong><br>
    `;
    container.appendChild(legenda);
}


    const grid = document.createElement("div");
    grid.className = "grid";

    produtos.filter(p => p.categoria === cat).forEach(p => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
  <img src="${p.imagem}" alt="${p.nome}">
  <h3>${p.nome}</h3>
  <p><strong>R$ ${p.preco.toFixed(2)}</strong></p>
  <p>Mín: ${p.min} unid</p>
  <div>
    <button onclick="alterarQtd(${p.id}, -${p.min})" ${!p.disponivel ? "disabled" : ""}>-</button>
    <span id="qtd-${p.id}">0</span>
    <button onclick="alterarQtd(${p.id}, ${p.min})" ${!p.disponivel ? "disabled" : ""}>+</button>
  </div>
  <p id="soma-${p.id}" style="color:green; font-weight:bold; display:none;"></p>
`;

      grid.appendChild(card);
    });

    container.appendChild(grid);
  });
}

function alterarQtd(id, qtd) {
    const produto = produtos.find(p => p.id === id);
    let item = carrinho.find(c => c.id === id);

    // Se for uma ADIÇÃO ou INCREMENTO (qtd > 0)
    if (qtd > 0) {
        // Encontra a quantidade atual no carrinho para ESTE produto (0 se for um novo item)
        const currentQtd = item ? item.quantidade : 0;
        
        // Calcula a nova quantidade se a operação for concluída
        const newQtd = currentQtd + qtd;

        // CHECAGEM DE LIMITE POR PRODUTO (288)
        if (newQtd > LIMITE_ITENS) {
            alert(`❌ Limite de ${LIMITE_ITENS} unidades atingido para o produto ${produto.nome}! Você pode continuar adicionando mais unidades de outros produtos :)`);
            return; // Impede a alteração
        }

        // Se o limite for OK:
        if (!item) {
            // Se o item for novo, adiciona
            carrinho.push({ ...produto, quantidade: qtd });
        } else {
            // Se já existe, incrementa
            item.quantidade += qtd;
        }

    // Se for uma REMOÇÃO ou DECREMENTO (qtd < 0)
    } else if (qtd < 0) {
        if (item) {
            item.quantidade += qtd;
            if (item.quantidade <= 0) {
                carrinho = carrinho.filter(c => c.id !== id);

                // 🔹 Reset visual quando zera
                document.getElementById(`qtd-${id}`).innerText = 0;
                const somaEl = document.getElementById(`soma-${id}`);
                if (somaEl) somaEl.style.display = "none";
            }
        }
    }

    atualizarCarrinho();
}


function atualizarCarrinho() {
  produtos.forEach(produto => {
    const qtdEl = document.getElementById(`qtd-${produto.id}`);
    const somaEl = document.getElementById(`soma-${produto.id}`);
    const item = carrinho.find(c => c.id === produto.id);

    if (item) {
      qtdEl.innerText = item.quantidade;
      if (item.quantidade > 0) {
        somaEl.innerText = (item.preco * item.quantidade).toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL"
        });
        somaEl.style.display = "inline";
      }
    } else {
      // 🔹 Se não está no carrinho → resetar
      qtdEl.innerText = 0;
      somaEl.style.display = "none";
    }
  });

  atualizarRodape();
}



function atualizarRodape() {
  let total = 0;
  let qtd = 0;

  carrinho.forEach(item => {
    total += item.preco * item.quantidade;
    qtd++;
  });

  document.getElementById("pedidoTotal").innerText =
    total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  document.getElementById("pedidoQtd").innerText =
    qtd + (qtd === 1 ? " produto" : " produtos");
}

function abrirResumoPedido() {
  if (carrinho.length === 0) {
    alert("Adicione produtos ao pedido antes de visualizar o resumo!");
    return;
  }

  const modal = document.getElementById("pedidoModal");
  modal.classList.add("show");

  const nome = document.getElementById("nomeCliente").value || "Não informado";
  const cnpj = document.getElementById("cnpjCliente").value || "Não informado";

  const resumo = document.getElementById("pedidoResumo");
  resumo.innerHTML = "";
  let total = 0;

  carrinho.forEach(item => {
    total += item.preco * item.quantidade;
    resumo.innerHTML += `
      <p>
        <strong>${item.quantidade} unid</strong> × ${item.nome} — 
        <strong>R$ ${(item.preco * item.quantidade).toFixed(2)}</strong>
      </p>`;
  });

  document.getElementById("pedidoResumoTotal").innerText =
    total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}


function fecharResumoPedido() {
  const modal = document.getElementById("pedidoModal");
  modal.classList.remove("show"); // fecha removendo 'show'
}

function copiarPedido() {
  const nome = document.getElementById("nomeCliente").value || "Não informado";
  const cnpj = document.getElementById("cnpjCliente").value || "Não informado";

  let texto = `*Resumo do Pedido Vòlia* 💜\n\n`;
  texto += `*Cliente:* ${nome}\n*CNPJ:* ${cnpj}\n\n`;

  let total = 0;
  carrinho.forEach(item => {
    total += item.preco * item.quantidade;
    texto += `● ${item.quantidade} × ${item.nome} — R$ ${(item.preco * item.quantidade).toFixed(2)}\n`;
  });

  texto += `\n *Total do Pedido:* ${total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`;

  navigator.clipboard.writeText(texto).then(() => {
    alert("Pedido copiado para a área de transferência!");
  });
}

function enviarWhatsApp() {
  const nome = document.getElementById("nomeCliente").value || "Não informado";
  const cnpj = document.getElementById("cnpjCliente").value || "Não informado";

  let texto = `*Resumo do Pedido Vòlia*\n\n`;
  texto += `*Cliente:* ${nome}\n*CNPJ:* ${cnpj}\n\n`;

  let total = 0;
  carrinho.forEach(item => {
    total += item.preco * item.quantidade;
    texto += `● ${item.quantidade} × ${item.nome} — R$ ${(item.preco * item.quantidade).toFixed(2)}\n`;
  });

  texto += `\n *Total do Pedido:* ${total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`;

  window.open("https://wa.me/?text=" + encodeURIComponent(texto), "_blank");
}

function salvarPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const nome = document.getElementById("nomeCliente").value || "Não informado";
  const cnpj = document.getElementById("cnpjCliente").value || "Não informado";

  let y = 20;

  // Cabeçalho
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("Resumo do Pedido Vòlia", 20, y);
  y += 12;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.text(`Cliente: ${nome}`, 20, y); y += 8;
  doc.text(`CNPJ: ${cnpj}`, 20, y); y += 12;

  // Produtos
  let total = 0;
  carrinho.forEach(item => {
    const linha = `${item.quantidade} × ${item.nome} — R$ ${(item.preco * item.quantidade).toFixed(2)}`;
    doc.text(linha, 20, y);
    y += 8;
    total += item.preco * item.quantidade;
  });

  // Total
  y += 10;
  doc.setFont("helvetica", "bold");
  doc.text(
    `Total do Pedido: ${total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`,
    20,
    y
  );

  // Baixar PDF
  doc.save("pedido.pdf");
}

// Inicializa renderização dos produtos
renderizarProdutos();


// --- FILTRO POR BUSCA ---



document.addEventListener("DOMContentLoaded", () => {
  const btnMenu = document.getElementById("btnMenu");
  const btnBusca = document.getElementById("btnBusca");
  const sidebar = document.getElementById("sidebar");
  const closeSidebar = document.getElementById("closeSidebar");
  const overlay = document.getElementById("overlay");
  const barraBusca = document.getElementById("barraBusca");
  const searchInput = document.getElementById("searchInput");
  const categoryLinks = document.querySelectorAll("#sidebar [data-categoria]");

  if (!btnMenu || !btnBusca || !sidebar || !barraBusca) {
    console.warn("Elementos do header não encontrados — verifique IDs (btnMenu, btnBusca, sidebar, barraBusca).");
    return;
  }

  // Normaliza strings para comparar (remove acento e lower)
  function normalizeStr(s = "") {
    return s.toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  }

  // Função de filtro por categoria (reaproveita sua lógica de grids/títulos)
  function filterByCategory(categoria) {
    const normalizedCategoria = normalizeStr(categoria || "");
    document.querySelectorAll(".grid").forEach(grid => {
      const titulo = grid.previousElementSibling; // <h2 class="cat-title">
      const tituloText = titulo ? normalizeStr(titulo.innerText) : "";
      if (!categoria || tituloText === normalizedCategoria) {
        grid.style.display = "";
        if (titulo) titulo.style.display = "";
      } else {
        grid.style.display = "none";
        if (titulo) titulo.style.display = "none";
      }
    });
  }

  // Abrir sidebar
  btnMenu.addEventListener("click", (e) => {
    e.stopPropagation();
    sidebar.classList.add("show");
    overlay.classList.remove("hidden");
    sidebar.setAttribute("aria-hidden", "false");
  });

  // Fechar sidebar
  closeSidebar.addEventListener("click", () => {
    sidebar.classList.remove("show");
    overlay.classList.add("hidden");
    sidebar.setAttribute("aria-hidden", "true");
  });

  // Overlay fecha ambos
  overlay.addEventListener("click", () => {
    sidebar.classList.remove("show");
    overlay.classList.add("hidden");
    barraBusca.classList.add("hidden");
    sidebar.setAttribute("aria-hidden", "true");
    barraBusca.setAttribute("aria-hidden", "true");
  });

  // Toggle busca
  btnBusca.addEventListener("click", (e) => {
    e.stopPropagation();
    const opened = !barraBusca.classList.contains("hidden");
    // fechar sidebar se estiver aberto
    if (sidebar.classList.contains("show")) {
      sidebar.classList.remove("show");
      overlay.classList.add("hidden");
    }
    if (opened) {
      barraBusca.classList.add("hidden");
      barraBusca.setAttribute("aria-hidden", "true");
    } else {
      barraBusca.classList.remove("hidden");
      barraBusca.setAttribute("aria-hidden", "false");
      // foco no input
      setTimeout(() => { if (searchInput) searchInput.focus(); }, 60);
    }
  });

  // Se clicar fora, fecha a barra de busca (opcional)
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".header") && !e.target.closest("#barraBusca") && !e.target.closest("#sidebar")) {
      if (!barraBusca.classList.contains("hidden")) barraBusca.classList.add("hidden");
    }
  });

  // Filtrar pela lista do sidebar
  categoryLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const categoria = link.getAttribute("data-categoria") || "";
      filterByCategory(categoria);
      // Fecha sidebar
      sidebar.classList.remove("show");
      overlay.classList.add("hidden");
    });
  });

  // Busca por texto (dentro do searchInput)
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const termo = normalizeStr(this.value);
      document.querySelectorAll(".grid").forEach(grid => {
        let temResultado = false;
        grid.querySelectorAll(".card").forEach(card => {
          const h = card.querySelector("h3");
          const nome = h ? normalizeStr(h.innerText) : "";
          if (nome.includes(termo)) {
            card.style.display = "";
            temResultado = true;
          } else {
            card.style.display = "none";
          }
        });

        const titulo = grid.previousElementSibling;
        if (temResultado || termo === "") {
          grid.style.display = "";
          if (titulo) titulo.style.display = "";
        } else {
          grid.style.display = "none";
          if (titulo) titulo.style.display = "none";
        }
      });
    });
  }

  // Fechar com ESC
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      sidebar.classList.remove("show");
      overlay.classList.add("hidden");
      barraBusca.classList.add("hidden");
    }
  });
});

// Toggle da busca
document.getElementById("btnBusca").addEventListener("click", () => {
  document.getElementById("barraBusca").classList.toggle("show");
});

// Botão menu abre sidebar
document.getElementById("btnMenu").addEventListener("click", () => {
  document.getElementById("sidebar").classList.add("show");
});

// Botão fechar sidebar
document.getElementById("closeSidebar").addEventListener("click", () => {
  document.getElementById("sidebar").classList.remove("show");
});

// Fecha clicando fora
document.addEventListener("click", (e) => {
  const sidebar = document.getElementById("sidebar");
  const btnMenu = document.getElementById("btnMenu");

  if (!sidebar.contains(e.target) && !btnMenu.contains(e.target)) {
    sidebar.classList.remove("show");
  }
});

