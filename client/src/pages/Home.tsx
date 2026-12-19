import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Check, Clock3, MapPin, Minus, Plus, ShoppingBag, ShoppingCart, Smartphone, Utensils, X } from "lucide-react";

type Item = { id: number; name: string; category: "Cachorro-quente" | "Marmitas"; description: string; price: number; emoji: string; tag?: string };
const menu: Item[] = [
  { id: 1, name: "Dog da Casa", category: "Cachorro-quente", description: "Salsicha, molho da casa, milho, batata palha e queijo.", price: 18, emoji: "🌭", tag: "Queridinho" },
  { id: 2, name: "Dog Completo", category: "Cachorro-quente", description: "Salsicha, purê, milho, ervilha, vinagrete e batata palha.", price: 23, emoji: "🌭" },
  { id: 3, name: "Dog Duplo", category: "Cachorro-quente", description: "Duas salsichas, molho especial, queijo e crocância extra.", price: 27, emoji: "🌭", tag: "Bem servido" },
  { id: 4, name: "Marmita Caseira", category: "Marmitas", description: "Arroz, feijão, proteína do dia e acompanhamento.", price: 25, emoji: "🍱", tag: "Almoço" },
  { id: 5, name: "Marmita Completa", category: "Marmitas", description: "Arroz, feijão, carne, salada fresca e guarnição.", price: 32, emoji: "🍛" },
  { id: 6, name: "Marmita Leve", category: "Marmitas", description: "Proteína grelhada, arroz e legumes do dia.", price: 29, emoji: "🥗" },
];
type Cart = Record<number, number>;
const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const WHATSAPP = "5513996173928";
const PICKUP_ADDRESS = "Avenida Zélia Gigliolli Galvez, 170 - Esmeralda - Praia Grande - São Paulo CEP 11713-300";
const PICKUP_MAP_URL = "https://maps.app.goo.gl/AqBtuX45vL1axGXS6";
const PICKUP_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(PICKUP_ADDRESS)}&output=embed`;
type InstallPromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };

export default function Home() {
  const [cart, setCart] = useState<Cart>({});
  const [category, setCategory] = useState("Todos");
  const [checkout, setCheckout] = useState(false);
  const [sent, setSent] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [showInstallHelp, setShowInstallHelp] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", service: "Entrega", address: "", payment: "Maquininha", change: "", notes: "" });
  const items = useMemo(() => menu.filter(m => category === "Todos" || m.category === category), [category]);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = menu.reduce((a, m) => a + m.price * (cart[m.id] || 0), 0);
  const update = (id: number, delta: number) => setCart(old => ({ ...old, [id]: Math.max(0, (old[id] || 0) + delta) }));
  const field = (key: keyof typeof form, value: string) => setForm(old => ({ ...old, [key]: value }));
  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches || Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
    setIsInstalled(standalone);
    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    const onInstalled = () => setIsInstalled(true);
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(error => console.error("PWA service worker registration failed:", error));
    }
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);
  const handleInstall = async () => {
    if (!installPrompt) {
      setShowInstallHelp(true);
      return;
    }
    await installPrompt.prompt();
    const result = await installPrompt.userChoice;
    if (result.outcome === "accepted") setIsInstalled(true);
    setInstallPrompt(null);
  };
  const sendOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = menu.filter(m => cart[m.id]).map(m => `• ${cart[m.id]}x ${m.name} — ${brl(m.price * cart[m.id])}`).join("\n");
    const message = ["Olá! Quero fazer um pedido pelo cardápio Food's Katia 😊", "", `*Pedido de ${form.name}*`, form.phone && `Contato: ${form.phone}`, "", lines, "", `*Total: ${brl(total)}*`, `Atendimento: ${form.service}`, form.service === "Entrega" && `Endereço: ${form.address}`, form.service === "Retirada" && `Endereço para retirada: ${PICKUP_ADDRESS}`, form.service === "Retirada" && `Mapa: ${PICKUP_MAP_URL}`, `Pagamento: ${form.payment}`, form.payment === "Dinheiro" && `Preciso de troco para: ${form.change ? brl(Number(form.change)) : "não informado"}`, form.notes && `Observações: ${form.notes}`, "", "Preços do cardápio são demonstrativos e serão confirmados pelo estabelecimento."].filter(Boolean).join("\n");
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  };
  return <div className="site-shell">
    <header className="topbar"><a href="#inicio" className="brand"><span className="brand-mark">fk</span><span>Food's <b>Katia</b><small>FEITO COM CARINHO</small></span></a><nav><a href="#cardapio">Cardápio</a><a href="#sobre">Como pedir</a><a href="#retirada">Retirada</a></nav>{!isInstalled&&<button className="install-top" aria-label="Instalar app" title="Instalar app" onClick={handleInstall}><Smartphone size={15}/> Instalar app</button>}<button className="cart-top" onClick={() => setCheckout(true)}><ShoppingBag size={17}/> Meu pedido <span>{count}</span></button></header>
    <main id="inicio">
      <section className="hero"><div className="hero-copy"><div className="eyebrow"><span/> SABOR DE COMIDA FEITA EM CASA</div><h1>Seu dia merece<br/><em>comida de verdade.</em></h1><p>Cachorro-quente caprichado e marmita caseira, preparados com aquele carinho que dá pra sentir em cada mordida.</p><a className="primary-btn" href="#cardapio">Ver o cardápio <ArrowRight size={18}/></a><div className="hero-meta"><span><Clock3 size={15}/> Peça sem complicação</span><span><MapPin size={15}/> Entrega ou retirada</span></div></div><div className="hero-art"><div className="sunburst"/><div className="plate">🍱</div><div className="floating hotdog">🌭<span>Dog da casa</span></div><div className="floating lunch">🍛<span>Marmita caseira</span></div><div className="hero-note">BOM, FARTO<br/>E FEITO NA HORA <span>♡</span></div></div><div className="hero-sticker">Sabor<br/>de casa <span>✳</span></div></section>
      <section className="menu-section" id="cardapio"><div className="section-head"><div><div className="eyebrow">ESCOLHA O SEU FAVORITO</div><h2>O que vai ser hoje?</h2><p>Adicione ao pedido e finalize pelo WhatsApp.</p></div><div className="filters">{["Todos", "Cachorro-quente", "Marmitas"].map(c=><button key={c} className={category===c?"filter active":"filter"} onClick={()=>setCategory(c)}>{c}</button>)}</div></div><div className="menu-grid">{items.map((item,i)=><article className="food-card" key={item.id}><div className={`food-image food-${i%3}`}><span className="food-emoji">{item.emoji}</span>{item.tag&&<span className="tag">{item.tag}</span>}</div><div className="food-info"><div className="food-type">{item.category}</div><h3>{item.name}</h3><p>{item.description}</p><div className="food-bottom"><strong>{brl(item.price)}</strong>{cart[item.id]?<div className="stepper"><button onClick={()=>update(item.id,-1)} aria-label="Diminuir"><Minus size={15}/></button><b>{cart[item.id]}</b><button onClick={()=>update(item.id,1)} aria-label="Aumentar"><Plus size={15}/></button></div>:<button className="add-btn" onClick={()=>update(item.id,1)}><Plus size={16}/> Adicionar</button>}</div></div></article>)}</div><p className="sample-note">* Itens e preços de exemplo — vamos atualizar com o cardápio real da Katia.</p></section>
      <section className="how" id="sobre"><div className="how-icon"><Utensils size={25}/></div><div><div className="eyebrow">RÁPIDO E FÁCIL</div><h2>Seu pedido, do seu jeito.</h2><p>Monte seu carrinho, escolha entrega ou retirada e selecione maquininha ou dinheiro com troco. A gente organiza tudo numa mensagem pra você enviar pelo WhatsApp.</p></div><button className="outline-btn" onClick={()=>setCheckout(true)}>Fazer meu pedido <ArrowRight size={16}/></button></section>
      <section className="pickup-section" id="retirada"><div className="pickup-copy"><div className="eyebrow">PREFERE RETIRAR?</div><h2>Busque seu pedido com a gente.</h2><p>Escolha <b>Retirada</b> na finalização e venha até o nosso endereço.</p><div className="pickup-address"><span className="pickup-pin"><MapPin size={18}/></span><span><b>Food's Katia</b><small>{PICKUP_ADDRESS}</small></span></div><a className="primary-btn pickup-link" href={PICKUP_MAP_URL} target="_blank" rel="noreferrer">Abrir rota no Google Maps <ArrowRight size={17}/></a></div><div className="pickup-map"><iframe title="Mapa do endereço para retirada Food's Katia" src={PICKUP_EMBED_URL} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/><a href={PICKUP_MAP_URL} target="_blank" rel="noreferrer">Abrir mapa em tela cheia</a></div></section>
    </main><footer><span className="brand-mark small">fk</span><span>Food's Katia · Feito com carinho</span><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">Fale com a gente no WhatsApp ↗</a></footer>
    {checkout&&<div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget){setCheckout(false);setSent(false)}}}><aside className="checkout-panel"><div className="panel-head"><div><div className="eyebrow">QUASE LÁ</div><h2>Seu pedido</h2></div><button className="close-btn" onClick={()=>{setCheckout(false);setSent(false)}} aria-label="Fechar"><X/></button></div>{sent?<div className="success"><div className="success-icon"><Check size={30}/></div><h3>Pedido preparado!</h3><p>A conversa com a Food's Katia abriu no WhatsApp. Toque em <b>Enviar</b> por lá para confirmar seu pedido.</p><button className="primary-btn" onClick={()=>{setCheckout(false);setSent(false);setCart({})}}>Voltar ao cardápio <ArrowRight size={17}/></button></div>:<><div className="cart-lines">{menu.filter(m=>cart[m.id]).length?menu.filter(m=>cart[m.id]).map(m=><div className="cart-line" key={m.id}><span className="line-emoji">{m.emoji}</span><div className="line-desc"><b>{m.name}</b><small>{brl(m.price)} cada</small></div><div className="stepper"><button onClick={()=>update(m.id,-1)}><Minus size={14}/></button><b>{cart[m.id]}</b><button onClick={()=>update(m.id,1)}><Plus size={14}/></button></div><strong>{brl(m.price*cart[m.id])}</strong></div>):<div className="empty-cart"><ShoppingCart size={28}/><p>Seu carrinho está vazio.</p><button onClick={()=>setCheckout(false)}>Escolher itens</button></div>}</div>{count>0&&<form onSubmit={sendOrder} className="order-form"><div className="total-row"><span>Total dos itens</span><b>{brl(total)}</b></div><label>Seu nome<input required value={form.name} onChange={e=>field("name",e.target.value)} placeholder="Como podemos te chamar?"/></label><label>Seu telefone <span className="optional">opcional</span><input value={form.phone} onChange={e=>field("phone",e.target.value)} placeholder="(13) 99999-9999"/></label><div className="field-row"><label>Como prefere?<select value={form.service} onChange={e=>field("service",e.target.value)}><option>Entrega</option><option>Retirada</option></select></label><label>Pagamento<select value={form.payment} onChange={e=>field("payment",e.target.value)}><option>Maquininha</option><option>Dinheiro</option></select></label></div>{form.service==="Entrega"&&<label>Endereço de entrega<input required value={form.address} onChange={e=>field("address",e.target.value)} placeholder="Rua, número, bairro"/></label>}{form.service==="Retirada"&&<div className="pickup-checkout"><MapPin size={17}/><span><b>Retirada no local</b><small>{PICKUP_ADDRESS}</small><a href={PICKUP_MAP_URL} target="_blank" rel="noreferrer">Ver rota no Google Maps</a></span></div>}{form.payment==="Dinheiro"&&<label>Troco para quanto? <span className="optional">opcional</span><input type="number" min="0" step="0.01" value={form.change} onChange={e=>field("change",e.target.value)} placeholder="Ex.: 50,00"/></label>}<label>Observações <span className="optional">opcional</span><textarea value={form.notes} onChange={e=>field("notes",e.target.value)} placeholder="Algum detalhe para seu pedido?" rows={2}/></label><button className="send-btn" type="submit">Continuar pelo WhatsApp <ArrowRight size={17}/></button><small className="whatsapp-hint">Você confere e confirma o envio no WhatsApp.</small></form>}</>}</aside></div>}{showInstallHelp&&<div className="install-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setShowInstallHelp(false)}}><section className="install-dialog" role="dialog" aria-modal="true" aria-labelledby="install-title"><button className="install-close" onClick={()=>setShowInstallHelp(false)} aria-label="Fechar"><X size={19}/></button><div className="install-dialog-icon"><Smartphone size={25}/></div><div className="eyebrow">FOOD'S KATIA NO SEU CELULAR</div><h2 id="install-title">Instale o app</h2><p>Adicione o cardápio à tela inicial para abrir como um aplicativo.</p>{/iphone|ipad|ipod/i.test(navigator.userAgent)?<ol><li>Toque em <b>Compartilhar</b> no Safari.</li><li>Escolha <b>Adicionar à Tela de Início</b>.</li><li>Confirme em <b>Adicionar</b>.</li></ol>:/android/i.test(navigator.userAgent)?<ol><li>Abra o menu do navegador <b>⋮</b>.</li><li>Toque em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.</li><li>Confirme a instalação.</li></ol>:<ol><li>No Chrome ou Edge, clique no ícone de instalação na barra de endereço, se estiver disponível.</li><li>Ou abra o menu do navegador e escolha <b>Instalar Food's Katia</b>.</li></ol>}<button className="primary-btn install-done" onClick={()=>setShowInstallHelp(false)}>Entendi</button></section></div>}</div>;
}
