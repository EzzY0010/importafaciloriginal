// Public landing page. Checkout URLs remain centralized in src/config/checkouts.ts.
import type { SupabaseClient as UntypedClient } from "@supabase/supabase-js";
import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Brain,
  Calculator,
  Check,
  ChevronDown,
  Clock3,
  Crown,
  ExternalLink,
  Gem,
  Globe,
  MessageCircle,
  PackageSearch,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  WalletCards,
  X,
} from "lucide-react";
import wolfLogo from "@/assets/wolf-logo-clean.png";
import { Button } from "@/components/ui/button";
import LeadCaptureInline from "@/components/LeadCaptureInline";
import { PUBLIC_CARD_SUBSCRIPTION_CHECKOUTS, getPlanCheckoutUrl } from "@/config/checkouts";
import { getSupabaseClient } from "@/lib/backend";
import { DEFAULT_SITE_SETTINGS, parseSiteSettings, type SiteSettings } from "@/lib/siteSettings";

const TIKTOK_URL = "https://www.tiktok.com/@importafaciloriginal";
const WHATSAPP_BASE = "https://wa.me/5511958690389";
const WHATSAPP_GENERAL = `${WHATSAPP_BASE}?text=${encodeURIComponent("Olá! Vim pelo site ImportaFácil e quero saber mais sobre os planos.")}`;
const WHATSAPP_LINKS = {
  beginners: `${WHATSAPP_BASE}?text=${encodeURIComponent("Olá! Vim pelo site ImportaFácil e quero saber mais sobre o plano Beginners.")}`,
  elite: `${WHATSAPP_BASE}?text=${encodeURIComponent("Olá! Vim pelo site ImportaFácil e quero saber mais sobre o plano Elite.")}`,
  direct: `${WHATSAPP_BASE}?text=${encodeURIComponent("Olá! Vim pelo site ImportaFácil e quero saber mais sobre o plano Direct.")}`,
};

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

const SectionHeading = ({ eyebrow, title, accent, description }: { eyebrow: string; title: string; accent?: string; description?: string }) => (
  <div className="mx-auto mb-10 max-w-3xl text-center">
    <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.24em] text-gold/80 sm:text-xs">{eyebrow}</p>
    <h2 className="text-3xl font-extrabold tracking-tight text-hero-foreground sm:text-4xl lg:text-5xl">
      {title} {accent && <span className="text-gold">{accent}</span>}
    </h2>
    {description && <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-hero-foreground/65 sm:text-base">{description}</p>}
  </div>
);

type LandingPlan = {
  id: "beginners" | "elite" | "direct";
  title: string;
  shortLabel: string;
  audience: string;
  description: string;
  price: string;
  period: string;
  previousPrice?: string;
  promoText?: string;
  includedBenefit?: string;
  checkoutUrl?: string;
  whatsappUrl: string;
  features: string[];
  notIncluded: string[];
  icon: ReactNode;
  featured?: boolean;
};

const landingPlans: LandingPlan[] = [
  {
    id: "beginners",
    title: "Importafacil Beginners",
    shortLabel: "Aprender do zero",
    audience: "Para quem nunca importou ou quer aprender com direção.",
    description: "Aprenda a garimpar em Vinted e Grailed com Calculadora Pro, networking e passo a passo individual com o mentor.",
    price: "47,90",
    period: "/mês · cobrança recorrente",
    previousPrice: "147,00",
    promoText: "1º mês por R$ 17,90 (promocional). A partir do 2º mês, R$ 47,90/mês, cobrança recorrente. Cancele quando quiser.",
    checkoutUrl: PUBLIC_CARD_SUBSCRIPTION_CHECKOUTS.beginners,
    whatsappUrl: WHATSAPP_LINKS.beginners,
    features: ["Calculadora Pro", "Grupo exclusivo de networking", "Suporte para dúvidas", "Passo a passo individual com o mentor", "Aprendizado em Vinted e Grailed"],
    notIncluded: ["Acompanhamento completo vitalício", "Compra intermediada de peças"],
    icon: <Globe className="h-5 w-5" />,
  },
  {
    id: "elite",
    title: "Importafacil Elite",
    shortLabel: "Acompanhamento completo",
    audience: "Para quem quer estrutura, profundidade e acesso vitalício.",
    description: "Acompanhamento completo e acesso vitalício ao ecossistema para avançar em diferentes plataformas e etapas da operação.",
    price: "147,90",
    period: "à vista · vitalício",
    previousPrice: "497,00",
    includedBenefit: "1 ano de Spotify Premium",
    checkoutUrl: getPlanCheckoutUrl("anual"),
    whatsappUrl: WHATSAPP_LINKS.elite,
    features: ["Todos os recursos da mentoria e do site", "Depop, Vinted, Grailed e outras plataformas", "Aulas de fotos, Canva, vendas e precificação", "Mais de 15 fontes de garimpo", "Grupo VIP", "Acompanhamento na primeira importação", "Suporte prioritário em até 24h", "Acesso vitalício"],
    notIncluded: ["Compra intermediada como serviço do Direct"],
    icon: <Crown className="h-5 w-5" />,
    featured: true,
  },
  {
    id: "direct",
    title: "ImportaFácil Direct",
    shortLabel: "Compra intermediada",
    audience: "Para lojistas que querem comprar peças sem fazer todo o processo de importação.",
    description: "Serviço de intermediação de compra: você escolhe a peça ou boné de luxo, nós cuidamos da importação. A compra pode ser feita a partir de uma peça.",
    price: "12,90",
    period: "/mês · cobrança recorrente",
    previousPrice: "37,90",
    checkoutUrl: PUBLIC_CARD_SUBSCRIPTION_CHECKOUTS.conexaoUsa,
    whatsappUrl: WHATSAPP_LINKS.direct,
    features: ["Grupo no WhatsApp para lojistas", "Promoções e peças a preço exclusivo", "Compra intermediada com segurança", "As peças podem chegar em até 7 dias", "Suporte direto pelo WhatsApp"],
    notIncluded: ["Não é um curso ou mentoria", "Não inclui as aulas do Beginners/Elite"],
    icon: <ShoppingBag className="h-5 w-5" />,
  },
];

const comparisonRows = [
  { label: "Para quem nunca importou", values: [true, true, false] },
  { label: "Aprender a importar", values: [true, true, false] },
  { label: "Acesso vitalício", values: [false, true, false] },
  { label: "Compra intermediada para lojista", values: [false, false, true] },
  { label: "Aulas e acompanhamento completo", values: [false, true, false] },
  { label: "Grupo / suporte pelo WhatsApp", values: [true, true, true] },
  { label: "Acesso às fontes e ferramentas", values: [true, true, false] },
];

const problems = [
  { icon: <ShieldAlert className="h-5 w-5" />, title: "Medo de golpes", text: "Você não sabe se o anúncio, vendedor e pagamento são confiáveis." },
  { icon: <PackageSearch className="h-5 w-5" />, title: "Fontes espalhadas", text: "Pesquisar em vários lugares sem contexto torna a decisão mais lenta." },
  { icon: <WalletCards className="h-5 w-5" />, title: "Taxas surpresa", text: "Frete, conversão e custos de importação podem mudar sua margem." },
  { icon: <Calculator className="h-5 w-5" />, title: "Margem sem clareza", text: "Sem uma conta simples, você pode comprar sem saber o custo final." },
  { icon: <Clock3 className="h-5 w-5" />, title: "Processo demorado", text: "Traduzir, comparar e organizar tudo manualmente consome tempo." },
];

const tools = [
  { icon: <Brain className="h-5 w-5" />, title: "IA Garimpeira · Lobo das Importações", text: "Tire dúvidas, analise oportunidades e organize seu próximo passo." },
  { icon: <Globe className="h-5 w-5" />, title: "Busca Global Copia e Cola", text: "Encontre termos e oportunidades em plataformas internacionais." },
  { icon: <Calculator className="h-5 w-5" />, title: "Calculadora Pro Multimoedas", text: "Converta valores e estime custo, frete e preço de venda." },
  { icon: <Gem className="h-5 w-5" />, title: "Fontes Globais", text: "Explore referências da China, Europa, Estados Unidos e outros mercados." },
];

const LandingPlanCard = ({ plan }: { plan: LandingPlan }) => (
  <article className={`relative flex h-full flex-col rounded-3xl border p-5 transition-all duration-300 hover:-translate-y-1 sm:p-6 ${plan.featured ? "border-gold/60 bg-[linear-gradient(160deg,hsl(var(--gold)/0.14),hsl(var(--hero-bg))_55%)] shadow-[0_0_42px_hsl(43_80%_55%_/_0.13)]" : "border-hero-foreground/12 bg-hero-foreground/[0.035] hover:border-gold/35"}`}>
    {plan.featured && <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-gold-foreground shadow-lg">Melhor custo-benefício</div>}
    <div className="mb-5 flex items-start gap-3">
      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${plan.featured ? "bg-gold text-gold-foreground" : "bg-hero-foreground/8 text-gold"}`}>{plan.icon}</span>
      <div className="pt-0.5">
        <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-gold/80">{plan.shortLabel}</p>
        <h3 className="font-bold text-hero-foreground">{plan.title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-hero-foreground/60">{plan.audience}</p>
      </div>
    </div>
    <p className="mb-5 text-sm leading-relaxed text-hero-foreground/70">{plan.description}</p>
    <div className="mb-5 min-h-[78px] border-b border-hero-foreground/10 pb-5">
      {plan.previousPrice && <p className="text-xs text-hero-foreground/55 line-through">De R$ {plan.previousPrice}</p>}
      <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5"><span className="text-xs font-semibold text-hero-foreground/55">R$</span><span className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${plan.featured ? "text-gold" : "text-hero-foreground"}`}>{plan.price}</span><span className="text-xs text-hero-foreground/55">{plan.period}</span></p>
    </div>
    {plan.promoText && <p className="mb-5 rounded-xl border border-gold/30 bg-gold/10 px-3 py-2.5 text-xs font-bold leading-relaxed text-gold">{plan.promoText}</p>}
    {plan.includedBenefit && <div className="mb-5 flex items-center gap-2 rounded-xl border border-gold/25 bg-gold/10 px-3 py-2.5 text-xs font-bold text-gold"><Sparkles className="h-4 w-4 shrink-0" />{plan.includedBenefit}</div>}
    <div className="mb-6 flex-1 space-y-2.5">
      {plan.features.map((feature) => <div key={feature} className="flex items-start gap-2 text-xs leading-relaxed text-hero-foreground/80"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" /><span>{feature}</span></div>)}
      {plan.notIncluded.map((feature) => <div key={feature} className="flex items-start gap-2 text-xs leading-relaxed text-hero-foreground/45"><X className="mt-0.5 h-4 w-4 shrink-0" /><span>{feature}</span></div>)}
    </div>
    {plan.checkoutUrl ? <Button asChild className="mt-auto h-11 w-full rounded-xl bg-gold font-bold text-gold-foreground shadow-[0_0_18px_hsl(43_80%_55%_/_0.16)] hover:bg-gold/90"><a href={plan.checkoutUrl} aria-label={`Escolher ${plan.title}`}>{"Quero conhecer"}<ArrowRight className="ml-2 h-4 w-4" /></a></Button> : <Button disabled className="mt-auto h-11 w-full rounded-xl bg-gold/70 font-bold text-gold-foreground">Em breve</Button>}
    <a href={plan.whatsappUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-hero-foreground/60 underline decoration-hero-foreground/25 underline-offset-4 transition-colors hover:text-gold hover:decoration-gold"><MessageCircle className="h-3.5 w-3.5" />Tirar dúvida no WhatsApp</a>
  </article>
);

const LandingPage = () => {
  const [settings, setSettings] = useState<SiteSettings>({ ...DEFAULT_SITE_SETTINGS });

  useEffect(() => {
    let active = true;
    let channel: { unsubscribe: () => Promise<unknown> } | null = null;
    void (async () => {
      const supabase = await getSupabaseClient();
      if (!supabase || !active) return;
      const { data } = await (supabase as unknown as UntypedClient).from("site_settings").select("content").eq("id", "global").maybeSingle();
      if (active && data) setSettings(parseSiteSettings(data.content));
      channel = supabase.channel("public-site-settings-live").on("postgres_changes", { event: "*", schema: "public", table: "site_settings", filter: "id=eq.global" }, (payload) => {
        const content = (payload.new as { content?: unknown })?.content;
        if (active && content) setSettings(parseSiteSettings(content));
      }).subscribe();
    })();
    return () => { active = false; if (channel) void channel.unsubscribe(); };
  }, []);

  const publicPlans: LandingPlan[] = landingPlans.map((plan) => plan.id === "beginners" ? { ...plan, title: settings.beginners_title, description: settings.beginners_description, price: settings.beginners_price, period: settings.beginners_period, previousPrice: settings.beginners_previous_price.trim() || plan.previousPrice } : plan.id === "elite" ? { ...plan, title: settings.elite_title, description: settings.elite_description, price: "147,90", period: "à vista · vitalício", previousPrice: "497,00", includedBenefit: settings.elite_included_benefit.trim() || plan.includedBenefit } : { ...plan, title: settings.usa_title, description: settings.usa_description, price: settings.usa_price, period: settings.usa_period, features: settings.usa_features.split("\n").map((feature) => feature.trim()).filter(Boolean) });
  const whatsappGeneral = settings.whatsapp_number.replace(/\D/g, "") ? `https://wa.me/${settings.whatsapp_number.replace(/\D/g, "")}` : WHATSAPP_GENERAL;

  return (
    <div translate="no" className="bg-hero text-hero-foreground">
      <div className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center" aria-hidden="true"><img src={wolfLogo} alt="" className="w-[60vw] max-w-[500px] select-none opacity-[0.045] sm:w-[40vw]" /></div>
      {settings.announcement_enabled && settings.announcement_text.trim() && <div role="status" className="relative z-10 bg-gold px-4 py-2.5 text-center text-xs font-bold text-gold-foreground sm:text-sm">{settings.announcement_text}</div>}

      <section className="relative z-10 flex min-h-[88svh] flex-col items-center justify-center px-5 py-16 text-center sm:px-6 sm:py-20">
        <div className="mx-auto w-full max-w-5xl space-y-6">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-gold/20 bg-gold/[0.06] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold/90 sm:text-xs"><Sparkles className="h-3.5 w-3.5" />{settings.hero_eyebrow}</div>
          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-7xl">{settings.hero_title_prefix} <span className="text-gold">{settings.hero_title_accent}</span><span className="mt-3 block text-2xl font-semibold leading-tight text-hero-foreground/75 sm:text-3xl lg:text-4xl">{settings.hero_subtitle}</span></h1>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-hero-foreground/70 sm:text-base lg:text-lg">{settings.hero_description}</p>
          <div className="grid gap-3 pt-3 text-left sm:grid-cols-2">
            <button onClick={() => scrollTo("plans-section")} className="group rounded-2xl border border-gold/40 bg-gold/[0.1] p-5 text-left transition-all hover:-translate-y-1 hover:border-gold hover:bg-gold/[0.16]"><span className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold"><Target className="h-4 w-4" />Rota 1</span><strong className="block text-lg text-hero-foreground">Nunca importei — quero aprender do zero</strong><span className="mt-2 flex items-center text-xs text-hero-foreground/60">Conheça o Beginners <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></span></button>
            <button onClick={() => scrollTo("plans-section")} className="group rounded-2xl border border-hero-foreground/15 bg-hero-foreground/[0.04] p-5 text-left transition-all hover:-translate-y-1 hover:border-gold/50"><span className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold"><ShoppingBag className="h-4 w-4" />Rota 2</span><strong className="block text-lg text-hero-foreground">Já vendo / já importo — quero escalar</strong><span className="mt-2 flex items-center text-xs text-hero-foreground/60">Compare Elite e Direct <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></span></button>
          </div>
          <div className="mx-auto flex max-w-2xl items-center justify-center gap-3 pt-2 text-left"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/10 text-gold"><BadgeCheck className="h-5 w-5" /></span><p className="text-xs leading-relaxed text-hero-foreground/60"><strong className="text-hero-foreground/85">Alexandre é o mentor do ImportaFácil.</strong> Ele ensina caminhos mais claros para pesquisar, analisar e importar oportunidades.</p></div>
        </div>
      </section>

      <nav id="section-navigation" aria-label="Navegação pública" className="sticky top-0 z-30 border-y border-hero-foreground/10 bg-hero/95 backdrop-blur-xl"><div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-4 py-3 scrollbar-thin sm:px-6"><Link to="/" className="mr-auto shrink-0 text-sm font-extrabold tracking-tight text-hero-foreground">Importa<span className="text-gold">Fácil</span></Link><a href="#social-proof" className="shrink-0 rounded-lg px-3 py-2 text-xs font-semibold text-hero-foreground/65 hover:bg-gold/10 hover:text-gold">Feedbacks</a><a href="#como-funciona" className="shrink-0 rounded-lg px-3 py-2 text-xs font-semibold text-hero-foreground/65 hover:bg-gold/10 hover:text-gold">Como funciona</a><Link to="/ferramentas" className="shrink-0 rounded-lg px-3 py-2 text-xs font-semibold text-hero-foreground/65 hover:bg-gold/10 hover:text-gold">Ferramentas</Link><a href="#plans-section" className="shrink-0 rounded-lg px-3 py-2 text-xs font-semibold text-hero-foreground/65 hover:bg-gold/10 hover:text-gold">Planos</a><a href="#faq" className="shrink-0 rounded-lg px-3 py-2 text-xs font-semibold text-hero-foreground/65 hover:bg-gold/10 hover:text-gold">FAQ</a><Link to="/login" className="shrink-0 rounded-xl bg-gold px-4 py-2 text-xs font-bold text-gold-foreground hover:bg-gold/90">Entrar</Link></div></nav>

      <section id="social-proof" className="relative z-10 scroll-mt-24 border-b border-hero-foreground/5 px-5 py-20 sm:px-6 sm:py-24"><div className="mx-auto max-w-6xl"><SectionHeading eyebrow="Prova social" title="Quem já importou com a gente —" accent="feedbacks reais no TikTok" description="Acompanhe os feedbacks mais recentes diretamente no perfil oficial do ImportaFácil. Não inventamos depoimentos: você vê a fonte original." /><div className="mx-auto max-w-4xl rounded-3xl border border-gold/25 bg-[radial-gradient(circle_at_top_right,hsl(var(--gold)/0.14),transparent_45%),hsl(var(--hero-bg)/0.7)] p-6 text-center shadow-xl sm:p-10"><div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-black text-white"><span className="text-3xl font-black">♪</span></div><h3 className="text-xl font-bold text-hero-foreground sm:text-2xl">Feedbacks recentes no perfil oficial</h3><p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-hero-foreground/65">O feed do TikTok é atualizado pelo próprio perfil. Abra para assistir aos vídeos de feedback e conteúdos relacionados a quem já está no ecossistema.</p><a href={TIKTOK_URL} target="_blank" rel="noreferrer" className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gold px-5 text-sm font-bold text-gold-foreground hover:bg-gold/90">Ver todos os feedbacks no TikTok <ExternalLink className="h-4 w-4" /></a></div></div></section>

      <section id="dor-solucao" className="relative z-10 scroll-mt-24 border-b border-hero-foreground/5 bg-hero-foreground/[0.018] px-5 py-20 sm:px-6 sm:py-24"><div className="mx-auto max-w-6xl"><SectionHeading eyebrow="Clareza antes da compra" title="Importar não precisa ser" accent="um salto no escuro." description="Organizamos o contexto e as ferramentas para você decidir com menos dúvida e mais segurança." /><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{problems.map((problem) => <article key={problem.title} className="rounded-2xl border border-hero-foreground/10 bg-hero-foreground/[0.035] p-4 transition-colors hover:border-gold/25 sm:p-5"><span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gold/10 text-gold">{problem.icon}</span><h3 className="mb-2 text-sm font-bold text-hero-foreground">{problem.title}</h3><p className="text-xs leading-relaxed text-hero-foreground/60">{problem.text}</p></article>)}</div></div></section>

      <section id="ferramentas" className="relative z-10 scroll-mt-24 px-5 py-20 sm:px-6 sm:py-24"><div className="mx-auto max-w-6xl"><SectionHeading eyebrow="Ferramentas" title="Do garimpo à decisão," accent="com mais contexto." description="Recursos para pesquisar, analisar e calcular antes de comprometer seu dinheiro." /><div className="grid gap-4 sm:grid-cols-2">{tools.map((tool, index) => <article key={tool.title} className="flex gap-4 rounded-2xl border border-hero-foreground/10 bg-hero-foreground/[0.035] p-5 hover:border-gold/30 sm:p-6"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-gold/15 bg-gold/[0.08] text-gold">{tool.icon}</span><div><p className="mb-1 text-[9px] font-bold uppercase tracking-[0.18em] text-hero-foreground/35">0{index + 1}</p><h3 className="mb-2 text-base font-bold text-hero-foreground">{tool.title}</h3><p className="text-sm leading-relaxed text-hero-foreground/60">{tool.text}</p></div></article>)}</div><div className="mt-8 grid gap-5 rounded-3xl border border-gold/25 bg-gold/[0.06] p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8"><div><p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gold">Exemplo ilustrativo na Calculadora Pro</p><h3 className="text-xl font-bold text-hero-foreground">Veja a margem antes de decidir</h3><p className="mt-2 max-w-xl text-sm leading-relaxed text-hero-foreground/65">Uma simulação simples: peça R$ 120 + frete e custos estimados de R$ 35 = custo de R$ 155. Com preço de venda de R$ 229, a margem bruta estimada seria R$ 74. É um exemplo, não uma promessa de lucro.</p></div><div className="rounded-2xl border border-gold/20 bg-hero-bg/70 p-5 text-center"><p className="text-xs text-hero-foreground/55">Custo total</p><p className="text-2xl font-extrabold text-gold">R$ 155</p><p className="mt-2 text-xs text-hero-foreground/55">Preço de venda: R$ 229</p><p className="text-sm font-bold text-hero-foreground">Margem estimada: R$ 74</p></div></div></div></section>

      <section id="como-funciona" className="relative z-10 scroll-mt-24 border-y border-hero-foreground/5 bg-hero-foreground/[0.018] px-5 py-20 sm:px-6 sm:py-24"><div className="mx-auto max-w-6xl"><SectionHeading eyebrow="Como funciona" title="Três passos para" accent="começar com clareza." /><div className="grid gap-4 md:grid-cols-3">{[{ n: "01", title: "Escolha sua rota", text: "Aprenda do zero com o Beginners, aprofunde com o Elite ou delegue a compra pelo Direct." }, { n: "02", title: "Use o ecossistema", text: "Pesquise fontes, analise oportunidades e estime custos com as ferramentas disponíveis." }, { n: "03", title: "Tome a decisão", text: "Você compara o contexto, tira suas dúvidas e segue para o checkout quando fizer sentido." }].map((step) => <article key={step.n} className="rounded-2xl border border-hero-foreground/10 bg-hero-foreground/[0.035] p-6"><p className="text-3xl font-black text-gold/70">{step.n}</p><h3 className="mt-5 text-lg font-bold text-hero-foreground">{step.title}</h3><p className="mt-2 text-sm leading-relaxed text-hero-foreground/60">{step.text}</p></article>)}</div></div></section>

      <section id="plans-section" className="relative z-10 scroll-mt-24 px-5 py-20 sm:px-6 sm:py-28"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="Planos" title="Escolha o caminho que" accent="combina com você." description="Beginners é aprendizado. Elite é acompanhamento completo e vitalício. Direct é compra intermediada para lojista." /><div className="grid items-stretch gap-4 lg:grid-cols-3">{publicPlans.map((plan) => <LandingPlanCard key={plan.id} plan={plan} />)}</div><div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center text-[11px] text-hero-foreground/60"><span>Preços atualizados. O valor que você vê aqui é o mesmo valor do checkout.</span><span>•</span><span>Pagamento processado com segurança</span><span>•</span><span>Pix e checkout online</span><span>•</span><span>Liberação após confirmação</span></div><div className="mt-12 overflow-x-auto rounded-3xl border border-hero-foreground/10 bg-hero-foreground/[0.025]"><table className="w-full min-w-[720px] border-collapse text-left text-xs"><caption className="sr-only">Tabela comparativa entre Beginners, Elite e Direct</caption><thead><tr className="border-b border-hero-foreground/10"><th className="p-4 font-semibold text-hero-foreground/60">Compare os planos</th>{publicPlans.map((plan) => <th key={plan.id} className={`p-4 text-sm font-bold ${plan.featured ? "text-gold" : "text-hero-foreground"}`}>{plan.title}</th>)}</tr></thead><tbody>{comparisonRows.map((row) => <tr key={row.label} className="border-b border-hero-foreground/5 last:border-0"><th className="p-4 font-medium text-hero-foreground/75">{row.label}</th>{row.values.map((value, index) => <td key={`${row.label}-${index}`} className="p-4">{value ? <Check className="h-4 w-4 text-gold" aria-label="Incluído" /> : <X className="h-4 w-4 text-hero-foreground/35" aria-label="Não incluído" />}</td>)}</tr>)}</tbody></table></div></div></section>

      <section id="lead-capture" className="relative z-10 scroll-mt-24 border-y border-hero-foreground/5 px-5 py-20 sm:px-6 sm:py-24"><div className="mx-auto max-w-3xl text-center"><p className="mb-3 text-[10px] font-bold uppercase tracking-[0.24em] text-gold/80 sm:text-xs">Ainda em dúvida?</p><h2 className="text-3xl font-extrabold tracking-tight text-hero-foreground sm:text-4xl">Fala com a gente antes de assinar.</h2><p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-hero-foreground/65">Deixe seus dados e conte o que você quer fazer. Você só escolhe depois de entender qual caminho faz mais sentido.</p><div className="mt-8"><LeadCaptureInline scrollToPlansId="plans-section" /></div></div></section>

      <section id="garantia" className="relative z-10 px-5 py-16 sm:px-6 sm:py-20"><div className="mx-auto flex max-w-4xl flex-col items-center gap-5 rounded-3xl border border-emerald-300/25 bg-emerald-300/[0.06] p-6 text-center sm:p-8"><ShieldCheck className="h-9 w-9 text-emerald-300" /><div><h2 className="text-xl font-bold text-hero-foreground sm:text-2xl">Garantia de 7 dias para reembolso</h2><p className="mt-2 text-sm leading-relaxed text-hero-foreground/65">Você pode pedir o reembolso dentro de 7 dias, conforme as regras da Gateway de pagamento. Em caso de dúvida, fale com a gente pelo WhatsApp.</p></div><a href={WHATSAPP_GENERAL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-emerald-200 underline underline-offset-4 hover:text-emerald-100"><MessageCircle className="h-4 w-4" />Tirar dúvida no WhatsApp</a></div></section>

      <section id="faq" className="relative z-10 scroll-mt-24 border-t border-hero-foreground/5 bg-hero-foreground/[0.018] px-5 py-20 sm:px-6 sm:py-24"><div className="mx-auto max-w-5xl"><SectionHeading eyebrow="FAQ" title="Objeções respondidas antes de" accent="começar." /><div className="grid gap-3 sm:grid-cols-2">{[
        ["Funciona para quem nunca importou?", "Sim. O Beginners foi organizado para quem quer começar do zero, com ferramentas, networking e passo a passo individual."],
        ["E se eu não gostar? Como funciona a garantia?", "Você pode pedir o reembolso dentro de 7 dias, conforme as regras da Gateway de pagamento. Fale com a gente se tiver dúvidas."],
        ["Quanto posso lucrar?", "Não existe lucro garantido. A margem depende da peça, custos, demanda, preço de venda e execução. Use a Calculadora Pro para analisar cada oportunidade."],
        ["Como funcionam a taxa e a alfândega?", "Os custos variam conforme produto, frete, origem e regras aplicáveis. Faça uma simulação antes de decidir e confirme os detalhes da operação."],
        ["Quem é o mentor Alexandre?", "Alexandre é o mentor do ImportaFácil e ensina caminhos para pesquisar, analisar e importar oportunidades. Não apresentamos aqui credenciais que não foram fornecidas."],
        ["Como falo com vocês antes de pagar?", "Use o botão Tirar dúvida no WhatsApp em qualquer plano ou o botão flutuante no canto da tela."],
        ["Como o acesso é liberado?", "Depois da confirmação do pagamento, o acesso é associado à sua conta e você entra pela página de login."],
        ["Posso começar por um plano menor e evoluir para o Elite?", "Sim. Você pode começar pelo Beginners ou Direct e conversar com a equipe sobre o próximo passo."],
      ].map(([question, answer]) => <article key={question} className="rounded-2xl border border-hero-foreground/10 bg-hero-foreground/[0.035] p-5"><h3 className="text-sm font-bold text-hero-foreground">{question}</h3><p className="mt-2 text-sm leading-relaxed text-hero-foreground/60">{answer}</p></article>)}</div></div></section>

      <footer className="relative z-10 border-t border-hero-foreground/10 bg-black/20 px-5 pb-24 pt-12 sm:px-6"><div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3"><div><Link to="/" className="text-xl font-extrabold tracking-tight text-hero-foreground">Importa<span className="text-gold">Fácil</span></Link><p className="mt-3 max-w-xs text-sm leading-relaxed text-hero-foreground/55">Garimpo internacional, ferramentas e caminhos mais claros para importar e revender.</p><a href={TIKTOK_URL} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold/80">TikTok @importafaciloriginal <ExternalLink className="h-3.5 w-3.5" /></a></div><div><h3 className="text-sm font-bold text-hero-foreground">Planos</h3><div className="mt-3 flex flex-col items-start gap-2 text-sm text-hero-foreground/55"><a href="#plans-section" className="hover:text-gold">Beginners</a><a href="#plans-section" className="hover:text-gold">Elite</a><a href="#plans-section" className="hover:text-gold">Direct</a><a href="#garantia" className="hover:text-gold">Garantia de 7 dias</a></div></div><div><h3 className="text-sm font-bold text-hero-foreground">Contato</h3><p className="mt-3 text-sm text-hero-foreground/55">WhatsApp: +55 11 95869-0389</p><a href={WHATSAPP_GENERAL} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-400"><MessageCircle className="h-4 w-4" />Falar no WhatsApp</a><p className="mt-4 text-xs leading-relaxed text-hero-foreground/40">CNPJ: [informar]<br />E-mail: [informar]<br /><a href="#" onClick={(event) => event.preventDefault()} className="underline underline-offset-2">Termos de uso [link pendente]</a><br /><a href="#" onClick={(event) => event.preventDefault()} className="underline underline-offset-2">Política de privacidade [link pendente]</a></p></div></div><div className="mx-auto mt-10 max-w-6xl border-t border-hero-foreground/10 pt-5 text-xs text-hero-foreground/35">© {new Date().getFullYear()} ImportaFácil. Informações e condições sujeitas às regras da Gateway de pagamento.</div></footer>
    </div>
  );
};

export default LandingPage;
