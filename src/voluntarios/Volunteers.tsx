import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";

// URL do app da Web do Google Apps Script que grava a planilha e devolve o link do grupo.
const ENDPOINT = "https://script.google.com/macros/s/AKfycbySDsYNvFUupuz6AL9FGEwUN48Apqvljo5v0QR8xJ9cZdaKjeYqpPqu73vm4ECEhYOOnQ/exec";

const TEAMS = [
  "Estacionamento",
  "Recepção",
  "Loja",
  "Limpeza da praia",
  "Restinga",
];

const DESCRIPTIONS: Record<string, string> = {
  "Estacionamento":
    "Indica onde ficam os estacionamentos privados e onde é permitido estacionar, e não deixa ninguém parar em locais proibidos, como na frente de garagens.",
  "Loja": "Monta a loja, atende os participantes e vende camisetas e produtos.",
  "Limpeza da praia":
    "Começa à meia-noite junto com toda a equipe e auxilia na recepção ou na restinga, conforme a organização decidir no dia. Depois do evento, faz a limpeza da praia, recolhendo lixo, resíduos e parte do material da organização.",
  "Restinga":
    "Delimita com estacas de madeira e fita zebrada toda a restinga, a área de preservação ambiental da beira da praia, e garante que ninguém ultrapasse essas barreiras antes, durante e depois do evento.",
  "Recepção":
    "Recebe os participantes, indica onde sentar e tira dúvidas, como onde ficam o banheiro, a loja da igreja e as camisetas.",
};

type Media = { photo: string; alt: string } | { video: string; alt: string };

// ilustrações por equipe; as que faltam ainda serão enviadas
const TEAM_MEDIA: Record<string, Media[]> = {
  "Estacionamento": [{ video: "equipe-estacionamento", alt: "Carros estacionados enquanto os participantes seguem pela passarela em direção à praia" }],
  "Restinga": [
    { photo: "equipe-restinga", alt: "Multidão na praia ao nascer do sol, atrás da fita zebrada, com um voluntário Staff observando" },  ],
  "Limpeza da praia": [{ video: "equipe-limpeza", alt: "Sacos de lixo recolhidos na carroceria de um caminhão, na beira da praia" }],
};

const SIZES = ["PP", "P", "M", "G", "GG"];
const SHIRT_PHOTOS = [
  "Voluntário da equipe ajoelhado na areia, com a camiseta escrito Staff nas costas",
  "Voluntária cantando com a mão levantada, usando a camiseta do Desperta",
  "Participante de boné e moletom do Desperta com as mãos levantadas",
  "Voluntário de costas com os braços erguidos e a camiseta Staff",
  "Três voluntárias sorrindo com a camiseta do Desperta",
];

const button =
  "w-full bg-[#c2410c] px-6 py-4 text-base font-bold text-white transition-colors hover:bg-[#9a3412] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1917] disabled:cursor-not-allowed disabled:opacity-50";
const quiet = "w-full py-2 text-base font-medium text-[#57534e] underline underline-offset-4 hover:text-[#1c1917]";
const DONE = 5;
const DECLINED = 6;
const field =
  "w-full border border-[#d6d3d1] bg-white px-4 py-3 text-base text-[#1c1917] focus:border-[#c2410c] focus:outline-none focus:ring-1 focus:ring-[#c2410c]";

const Step = ({ title, photo, alt, shape = "aspect-[3/2]", children }: { title: string; photo?: string; alt?: string; shape?: string; children: ReactNode }) => (
  <section className="animate-fade-up space-y-5">
    {photo && <img src={`/img/${photo}.jpg`} alt={alt} className={`${shape} w-full bg-[#e7e5e4] object-cover`} />}
    <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#1c1917]">{title}</h2>
    {children}
  </section>
);

const Carousel = () => {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const go = (next: number) => {
    const el = track.current;
    if (el) el.scrollTo({ left: el.clientWidth * ((next + SHIRT_PHOTOS.length) % SHIRT_PHOTOS.length), behavior: "smooth" });
  };
  const arrow = "absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-white/90 text-2xl text-[#1c1917] hover:bg-white";

  return (
    <div role="region" aria-roledescription="carrossel" aria-label="Fotos da camiseta">
      <div className="relative">
        <div
          ref={track}
          onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SHIRT_PHOTOS.map((alt, i) => (
            <img key={alt} src={`/img/camiseta-${i + 1}.jpg`} alt={alt} className="aspect-[4/5] w-full shrink-0 snap-center bg-[#e7e5e4] object-cover" />
          ))}
        </div>
        <button type="button" aria-label="Foto anterior" className={`${arrow} left-2`} onClick={() => go(index - 1)}>‹</button>
        <button type="button" aria-label="Próxima foto" className={`${arrow} right-2`} onClick={() => go(index + 1)}>›</button>
      </div>
      <div className="mt-3 flex justify-center gap-2" aria-hidden="true">
        {SHIRT_PHOTOS.map((alt, i) => (
          <span key={alt} className={`h-2 w-2 rounded-full ${i === index ? "bg-[#c2410c]" : "bg-[#d6d3d1]"}`} />
        ))}
      </div>
    </div>
  );
};

const choice = (selected: boolean) =>
  `flex cursor-pointer items-center justify-center border px-3 py-3 text-center text-base font-medium transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#1c1917] ${selected ? "border-[#c2410c] bg-[#c2410c] text-white" : "border-[#d6d3d1] bg-white text-[#1c1917] hover:border-[#c2410c]"}`;

export const Volunteers = (): JSX.Element => {
  const [step, setStep] = useState(0);
  const [team, setTeam] = useState("");
  const [hasShirt, setHasShirt] = useState(false);
  const [model, setModel] = useState("");
  const [size, setSize] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [groupLink, setGroupLink] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [step]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Informe o WhatsApp com DDD.");
      return;
    }
    if (!ENDPOINT) {
      if (import.meta.env.DEV) setStep(DONE);
      else setError("As inscrições ainda não estão abertas.");
      return;
    }
    setSending(true);
    try {
      // text/plain evita o preflight, que o Apps Script não responde
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          name,
          phone,
          team,
          confirmed: true,
          hasShirt,
          model: hasShirt ? "" : model,
          size: hasShirt ? "" : size,
        }),
      });
      const data = await response.json();
      if (!data.ok) throw new Error(data.error);
      setGroupLink(data.link);
      setStep(DONE);
    } catch {
      setError("Não conseguimos registrar sua inscrição. Verifique a internet e tente de novo.");
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="min-h-screen bg-white [font-family:'Raleway',Helvetica] [font-variant-numeric:lining-nums]">
      <header className="border-b border-t-4 border-b-[#e7e5e4] border-t-[#c2410c] bg-[#faf9f7]">
        <div className="mx-auto max-w-xl px-6 py-8">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#c2410c]">Desperta</p>
          <h1 className="mt-2 text-xl font-medium text-[#1c1917]">Inscrição de voluntários</h1>
          <p className="mt-1 text-sm text-[#57534e]">Domingo, 24 de janeiro de 2027 · Campeche</p>
        </div>
      </header>

      <div className="mx-auto max-w-xl px-6 py-10 text-lg leading-relaxed text-[#44403c]">
        {step >= 1 && step <= 4 && (
          <div className="mb-8">
            <button type="button" className="mb-4 text-sm font-medium text-[#57534e] underline underline-offset-4" onClick={() => setStep(step - 1)}>
              ← Voltar
            </button>
            <div className="flex gap-1" role="img" aria-label={`Passo ${step} de 4`}>
              {[1, 2, 3, 4].map((i) => (
                <span key={i} className={`h-1 flex-1 ${i <= step ? "bg-[#c2410c]" : "bg-[#e7e5e4]"}`} />
              ))}
            </div>
          </div>
        )}

        {step === 0 && (
          <Step title="Antes do sol nascer, alguém já está servindo" photo="vol-aerea" shape="aspect-square" alt="Vista aérea do Desperta: a multidão na praia do Campeche ao redor de uma cruz na areia">
            <p>O Desperta é um encontro com Deus ao nascer do sol. Para que ele aconteça, uma equipe passa a madrugada preparando tudo.</p>
            <p>Se você quer fazer parte dela, leia com calma os próximos passos. Leva cerca de 2 minutos.</p>
            <button type="button" className={button} onClick={() => setStep(1)}>
              Quero conhecer o compromisso
            </button>
          </Step>
        )}

        {step === 1 && (
          <Step title="Um compromisso diante de Deus" photo="vol-compromisso" alt="Duas pessoas orando em pé diante do mar ao amanhecer">
            <p>Ser voluntário no Desperta não é preencher uma vaga. É um compromisso que você assume diante de Deus.</p>
            <p>
              Não precisamos, e não queremos, quem venha apenas <strong>ajudar</strong>. Queremos quem venha{" "}
              <strong>servir</strong>, dedicando seu trabalho e seus dons ao Reino.
            </p>
            <blockquote className="border-l-2 border-[#c2410c] pl-4 italic text-[#57534e]">
              “Tudo o que fizerem, façam de todo o coração, como para o Senhor.” <span className="not-italic">Colossenses 3:23</span>
            </blockquote>
            <button type="button" className={button} onClick={() => setStep(2)}>
              Eu entendo
            </button>
            <button type="button" className={quiet} onClick={() => setStep(DECLINED)}>
              Ainda não consigo assumir
            </button>
          </Step>
        )}

        {step === 2 && (
          <Step title="Será uma noite em claro" photo="vol-madrugada" alt="Louvor na beira do mar com o céu ainda escuro">
            <ul className="divide-y divide-[#e7e5e4] border-y border-[#e7e5e4] [&>li]:py-4">
              <li><strong>Meia-noite de sábado para domingo (00h de 24/01):</strong> começa a organização.</li>
              <li><strong>Domingo, 4h:</strong> começa o evento.</li>
            </ul>
            <p>Você vai virar a noite trabalhando e continuar servindo durante o encontro.</p>
            <p>Só avance se estiver disposto a encarar essa missão até o fim.</p>
            <button type="button" className={button} onClick={() => setStep(3)}>
              Estou ciente
            </button>
            <button type="button" className={quiet} onClick={() => setStep(DECLINED)}>
              Ainda não consigo assumir
            </button>
          </Step>
        )}

        {step === 3 && (
          <Step title="Sua camiseta de voluntário">
            <Carousel />
            <p>É indispensável que todos os voluntários estejam usando a camiseta staff do Desperta, para que possam ser facilmente identificados.</p>
            <p>
              Já participou de alguma edição ou conhece alguém que já participou e possa te emprestar a camiseta? Pode usar sem problema.
              Caso não consiga uma emprestada, você pode adquirir a sua por <strong>R$ 60</strong>.
            </p>
            <p className="border-l-2 border-[#c2410c] bg-[#faf9f7] p-4 text-base">
              A camiseta é de <strong>algodão</strong> e tem modelagem <strong>ligeiramente oversized</strong>.
            </p>
            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                setStep(4);
              }}
            >
              <label className="flex cursor-pointer items-center gap-3 text-base font-medium">
                <input type="checkbox" className="h-5 w-5 accent-[#c2410c]" checked={hasShirt} onChange={(e) => setHasShirt(e.target.checked)} />
                Já tenho a camiseta (ou vou conseguir uma)
              </label>
              {!hasShirt && (
                <>
                  <fieldset>
                    <legend className="mb-2 text-base font-bold">Modelo</legend>
                    <div className="grid grid-cols-2 gap-2">
                      {["Masculino", "Feminino"].map((option) => (
                        <label key={option} className={choice(model === option)}>
                          <input type="radio" name="model" className="sr-only" required value={option} checked={model === option} onChange={() => setModel(option)} />
                          {option}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset>
                    <legend className="mb-2 text-base font-bold">Tamanho</legend>
                    <div className="grid grid-cols-5 gap-2">
                      {SIZES.map((option) => (
                        <label key={option} className={choice(size === option)}>
                          <input type="radio" name="size" className="sr-only" required value={option} checked={size === option} onChange={() => setSize(option)} />
                          {option}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </>
              )}
              <button type="submit" className={button}>
                Estou ciente
              </button>
              <button type="button" className={quiet} onClick={() => setStep(DECLINED)}>
                Ainda não consigo assumir
              </button>
            </form>
          </Step>
        )}

        {step === 4 && (
          <Step title="Onde você quer servir?">
            <form onSubmit={submit} className="space-y-5">
              <label className="block space-y-1">
                <span className="text-base font-bold">Nome completo</span>
                <input className={field} required minLength={3} maxLength={100} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
              </label>
              <label className="block space-y-1">
                <span className="text-base font-bold">WhatsApp com DDD</span>
                <input className={field} required type="tel" inputMode="tel" maxLength={20} autoComplete="tel" placeholder="(48) 99999-9999" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </label>
              <fieldset className="space-y-2">
                <legend className="mb-2 text-base font-bold">Equipe</legend>
                <div className="space-y-2">
                  {TEAMS.map((option) => {
                    const selected = team === option;
                    return (
                      <label
                        key={option}
                        className={`flex cursor-pointer gap-3 border p-3 transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#1c1917] ${selected ? "border-[#c2410c] bg-[#fff7ed]" : "border-[#d6d3d1] bg-white hover:border-[#c2410c]"}`}
                      >
                        <input type="radio" name="team" className="sr-only" required value={option} checked={selected} onChange={() => setTeam(option)} />
                        {TEAM_MEDIA[option] && (
                          <span className="flex shrink-0 flex-col gap-2">
                            {TEAM_MEDIA[option].map((media) =>
                              "video" in media ? (
                                <video
                                  key={media.video}
                                  src={`/video/${media.video}.mp4`}
                                  poster={`/img/${media.video}-capa.jpg`}
                                  aria-label={media.alt}
                                  className="h-24 w-24 bg-[#1c1917] object-cover"
                                  autoPlay
                                  muted
                                  loop
                                  playsInline
                                />
                              ) : (
                                <img key={media.photo} src={`/img/${media.photo}.jpg`} alt={media.alt} className="h-24 w-24 bg-[#e7e5e4] object-cover" />
                              ),
                            )}
                          </span>
                        )}
                        <span className="min-w-0 flex-1 space-y-1">
                          <span className={`block text-base font-bold ${selected ? "text-[#c2410c]" : "text-[#1c1917]"}`}>{option}</span>
                          {option === "Estacionamento" && <span className="block text-xs font-bold uppercase tracking-wide text-[#57534e]">Apenas homens</span>}
                          <span className="block text-sm leading-snug text-[#57534e]">{DESCRIPTIONS[option]}</span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              <p className="border-l-2 border-[#c2410c] bg-[#faf9f7] p-4 text-base">
                A escolha não garante que você permanecerá nessa equipe. A liderança do evento pode fazer ajustes
                para garantir o melhor andamento da operação.
              </p>
              {error && <p role="alert" className="text-base font-bold text-red-700">{error}</p>}
              <button type="submit" className={button} disabled={sending}>
                {sending ? "Enviando..." : "Estou ciente e gostaria de participar"}
              </button>
              <p className="text-center text-sm text-[#78716c]">Seus dados serão usados apenas para organizar as equipes do Desperta.</p>
            </form>
          </Step>
        )}

        {step === DONE && (
          <Step title="Que alegria servir com você!" photo="vol-confirmado" alt="Pessoas com as mãos levantadas vendo o sol nascer">
            <p>Sua inscrição para a equipe <strong>{team}</strong> foi registrada.</p>
            <p><strong>Falta um passo:</strong> entre no grupo da sua equipe. É por lá que chegam as orientações.</p>
            {groupLink ? (
              <a href={groupLink} target="_blank" rel="noopener noreferrer" className={`${button} block text-center`}>
                Entrar no grupo da equipe
              </a>
            ) : (
              <p className="border-l-2 border-[#c2410c] bg-[#faf9f7] p-4 text-base">Pré-visualização: o botão do grupo aparece aqui depois que a planilha for conectada.</p>
            )}
          </Step>
        )}

        {step === DECLINED && (
          <Step title="Obrigado pela sinceridade">
            <p>Reconhecer que não é o momento também é levar o compromisso a sério.</p>
            <p>Você continua muito bem-vindo ao Desperta, e pode interceder por quem vai servir.</p>
            <a href="../" className={`${button} block text-center`}>
              Conhecer o Desperta
            </a>
            <button type="button" className={quiet} onClick={() => setStep(0)}>
              Voltar ao início
            </button>
          </Step>
        )}
      </div>

      {step === 4 && (
        <footer className="relative">
          <img
            src="/img/vol-equipe.jpg"
            alt="Voluntários com a camiseta do Desperta, abraçados dentro da água"
            loading="lazy"
            className="w-full bg-[#e7e5e4] sm:h-[640px] sm:object-cover sm:object-[center_62%]"
          />
          {/* funde o céu branco da foto com o fundo da página */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-white via-white/70 to-transparent" />
        </footer>
      )}
    </main>
  );
};
