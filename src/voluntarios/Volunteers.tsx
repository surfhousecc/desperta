import { FormEvent, ReactNode, useEffect, useState } from "react";

// URL do app da Web do Google Apps Script que grava a planilha e devolve o link do grupo.
const ENDPOINT = "https://script.google.com/macros/s/AKfycbySDsYNvFUupuz6AL9FGEwUN48Apqvljo5v0QR8xJ9cZdaKjeYqpPqu73vm4ECEhYOOnQ/exec";

const TEAMS = [
  "Estacionamento",
  "Recepção",
  "Loja",
  "Arrecadação",
  "Intercessão",
  "Limpeza da praia",
  "Restinga",
];

const DESCRIPTIONS: Record<string, string> = {
  "Estacionamento":
    "Indica onde ficam os estacionamentos privados e onde é permitido estacionar, e não deixa ninguém parar em locais proibidos, como na frente de garagens.",
  "Loja": "Monta a loja, atende os participantes e vende camisetas e produtos.",
  "Arrecadação":
    "Fica com as maquininhas de cartão e recebe as contribuições em um momento específico do Desperta.",
  "Intercessão": "Ora pelo evento, pela equipe e pelos participantes.",
  "Limpeza da praia":
    "Começa à meia-noite junto com toda a equipe e auxilia na recepção ou na restinga, conforme a organização decidir no dia. Depois do evento, faz a limpeza da praia, recolhendo lixo, resíduos e parte do material da organização.",
  "Restinga":
    "Delimita com estacas de madeira e fita zebrada toda a restinga, a área de preservação ambiental da beira da praia, e garante que ninguém ultrapasse essas barreiras antes, durante e depois do evento.",
  "Recepção":
    "Recebe os participantes, indica onde sentar e tira dúvidas, como onde ficam o banheiro, a loja da igreja e as camisetas.",
};

const button =
  "w-full bg-[#c2410c] px-6 py-4 text-base font-bold text-white transition-colors hover:bg-[#9a3412] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1917] disabled:cursor-not-allowed disabled:opacity-50";
const quiet = "w-full py-2 text-base font-medium text-[#57534e] underline underline-offset-4 hover:text-[#1c1917]";
const DONE = 5;
const DECLINED = 6;
const field =
  "w-full border border-[#d6d3d1] bg-white px-4 py-3 text-base text-[#1c1917] focus:border-[#c2410c] focus:outline-none focus:ring-1 focus:ring-[#c2410c]";

const Step = ({ title, photo, alt, children }: { title: string; photo?: string; alt?: string; children: ReactNode }) => (
  <section className="animate-fade-up space-y-5">
    {photo && <img src={`/img/${photo}.jpg`} alt={alt} className="aspect-[3/2] w-full bg-[#e7e5e4] object-cover" />}
    <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#1c1917]">{title}</h2>
    {children}
  </section>
);

export const Volunteers = (): JSX.Element => {
  const [step, setStep] = useState(0);
  const [team, setTeam] = useState("");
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
        body: JSON.stringify({ name, phone, team, confirmed: true }),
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
          <Step title="Antes do sol nascer, alguém já está servindo" photo="vol-oracao" alt="Participantes de mãos dadas orando na praia durante o Desperta">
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
              <li><strong>Domingo, 4h30:</strong> começa o evento.</li>
            </ul>
            <p>Você vai virar a noite trabalhando e continuar servindo durante o encontro.</p>
            <p>Só avance se estiver disposto a encarar essa missão até o fim.</p>
            <button type="button" className={button} onClick={() => setStep(3)}>
              Eu confirmo: vou virar a noite
            </button>
            <button type="button" className={quiet} onClick={() => setStep(DECLINED)}>
              Ainda não consigo assumir
            </button>
          </Step>
        )}

        {step === 3 && (
          <Step title="Sua camiseta de voluntário">
            <p>Todo voluntário precisa estar com a camiseta do Desperta.</p>
            <p>
              Já participou ou conhece quem participou? Pode usar a que conseguir. Se não, você adquire a sua por{" "}
              <strong>R$ 80</strong>.
            </p>
            <button type="button" className={button} onClick={() => setStep(4)}>
              Estou ciente
            </button>
            <button type="button" className={quiet} onClick={() => setStep(DECLINED)}>
              Ainda não consigo assumir
            </button>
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
                <div className="grid grid-cols-2 gap-2">
                  {TEAMS.map((option) => (
                    <label key={option} className={`flex cursor-pointer flex-col items-center justify-center border px-3 py-3 text-center text-base font-medium transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#1c1917] ${team === option ? "border-[#c2410c] bg-[#c2410c] text-white" : "border-[#d6d3d1] bg-white text-[#1c1917] hover:border-[#c2410c]"}`}>
                      <input type="radio" name="team" className="sr-only" required value={option} checked={team === option} onChange={() => setTeam(option)} />
                      {option}
                      {option === "Estacionamento" && <span className="text-xs font-bold uppercase tracking-wide">Apenas homens</span>}
                    </label>
                  ))}
                </div>
                <p aria-live="polite" className="text-base">{DESCRIPTIONS[team]}</p>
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
    </main>
  );
};
