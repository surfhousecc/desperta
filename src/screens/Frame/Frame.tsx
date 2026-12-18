import React, { useRef } from "react";
import { useToast } from "../../components/ui/toast";
import { ChevronLeft, ChevronRight } from "lucide-react";

const galleryImages = [
  { src: "https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/gallery1.jpg", alt: "Gallery 1" },
  { src: "https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/gallery2.jpg", alt: "Gallery 2" },
  { src: "https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/gallery3.jpg", alt: "Gallery 3" },
];

const desktopGalleryImages = [
  { src: "https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/desktopgallery1.jpg", alt: "Desktop Gallery 1" },
  { src: "https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/desktopgallery2.jpg", alt: "Desktop Gallery 2" },
  { src: "https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/desktopgallery3.jpg", alt: "Desktop Gallery 3" },
];


const SHOP_UTM = "utm_source=lp_desperta&utm_medium=referral&utm_campaign=desperta_genesis_2027";
const storeUrl = `https://shop.surfhouse.cc/?${SHOP_UTM}&utm_content=cta_loja`;

const shopProducts = [
  {
    name: "Camiseta Desperta Caramelo",
    price: "R$ 100,00",
    handle: "camiseta-desperta-caramelo",
    image: "https://cdn.shopify.com/s/files/1/0833/6870/6301/files/desperta_caramelo_1c74d2c3-7fd7-48ed-a412-53200d54789b.png?v=1791510077",
  },
  {
    name: "Camiseta Desperta Chumbo",
    price: "R$ 100,00",
    handle: "camiseta-desperta",
    image: "https://cdn.shopify.com/s/files/1/0833/6870/6301/files/desperta_chumbo_22630b0b-b390-4d50-b4d1-6526cec36a3b.png?v=1791510077",
  },
  {
    name: "Boné Five Panel Aba Curta Desperta",
    price: "R$ 100,00",
    handle: "bone-five-panel-aba-curta-desperta",
    image: "https://cdn.shopify.com/s/files/1/0833/6870/6301/files/bone_fivepanel_abacurta_preto_DESPERTA.png?v=1790645324",
  },
  {
    name: "Ecobag 30x40x6 Desperta",
    price: "R$ 45,00",
    handle: "ecobag-30x40x6-desperta",
    image: "https://cdn.shopify.com/s/files/1/0833/6870/6301/files/ecobag_30x40_desperta_8d0cc127-3b3b-4f04-b8ae-ea7812cece6e.png?v=1793816768",
  },
];

const productUrl = (handle: string) =>
  `https://shop.surfhouse.cc/products/${handle}?${SHOP_UTM}&utm_content=${handle}`;

const reminders = [
  {
    n: "01",
    title: "Evento gratuito",
    text: "Não é necessário se inscrever.",
  },
  {
    n: "02",
    title: "De sábado para domingo",
    text: "Início às 4h da madrugada de domingo, 24 de janeiro.",
  },
  {
    n: "03",
    title: "Praia do Campeche",
    text: "Acesso exclusivo pela Av. Pequeno Príncipe, à direita.",
  },
  {
    n: "04",
    title: "Aproximadamente 3 horas",
    text: "De louvor e adoração ao nascer do sol.",
  },
  {
    n: "05",
    title: "Se possível, vá de Uber",
    text: "O local tem poucos lugares para estacionar.",
  },
  {
    n: "06",
    title: "Traga a sua canga",
    text: "É a melhor forma de não bloquear a visão de ninguém. Cadeiras ficam no fundo do evento.",
  },
];

const SunriseMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 120 88" className={className} aria-hidden="true">
    <path d="M8 58a52 52 0 0 1 104 0h-16a36 36 0 0 0-72 0H8Z" fill="#F4A24A" />
    <path d="M26 58a34 34 0 0 1 68 0H78a18 18 0 0 0-36 0H26Z" fill="#F6B13A" />
    <path d="M44 58a16 16 0 0 1 32 0h-10a6 6 0 0 0-12 0H44Z" fill="#F8D36A" />
    <circle cx="60" cy="58" r="6.5" fill="#FFF8E8" />
    <path
      d="M6 72c8 5 14-5 24 0s16-5 24 0 16-5 24 0 16-5 24 0 14-5 16 0"
      fill="none"
      stroke="#E8832A"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);

export const Frame = (): JSX.Element => {
  const { showToast } = useToast();
  const testimonialScrollRef = useRef<HTMLDivElement>(null);
  const desktopTestimonialScrollRef = useRef<HTMLDivElement>(null);

  const scrollTestimonials = (direction: 'left' | 'right') => {
    if (testimonialScrollRef.current) {
      const scrollAmount = testimonialScrollRef.current.clientWidth;
      testimonialScrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const scrollDesktopTestimonials = (direction: 'left' | 'right') => {
    if (desktopTestimonialScrollRef.current) {
      const container = desktopTestimonialScrollRef.current;
      const scrollAmount = container.clientWidth;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleSaveToCalendar = () => {
    const event = {
      title: "DESPERTA GÊNESIS ☀️",
      location: "Av. Pequeno Príncipe, Praia do Campeche, Florianópolis - SC",
      details: "Louvor e adoração ao nascer do sol. Evento gratuito, sem inscrição. Acesso exclusivo pela Av. Pequeno Príncipe, à direita. A partir das 4h.",
    };

    const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//DESPERTA//Genesis//PT",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VTIMEZONE",
      "TZID:America/Sao_Paulo",
      "BEGIN:STANDARD",
      "DTSTART:19700101T000000",
      "TZOFFSETFROM:-0300",
      "TZOFFSETTO:-0300",
      "TZNAME:BRT",
      "END:STANDARD",
      "END:VTIMEZONE",
      "BEGIN:VEVENT",
      "DTSTART;TZID=America/Sao_Paulo:20270124T040000",
      "DTEND;TZID=America/Sao_Paulo:20270124T070000",
      `SUMMARY:${event.title}`,
      `LOCATION:${event.location}`,
      `DESCRIPTION:${event.details}`,
      "UID:desperta-genesis-2027@desperta.surfhouse.cc",
      `DTSTAMP:${stamp}`,
      "STATUS:CONFIRMED",
      "SEQUENCE:0",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);

    const userAgent = navigator.userAgent.toLowerCase();
    const isIOS = /iphone|ipad|ipod/.test(userAgent);
    const isAndroid = /android/.test(userAgent);
    const isMobile = isIOS || isAndroid;

    if (isMobile) {
      const link = document.createElement('a');
      link.href = url;
      link.download = 'desperta.ics';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      if (isIOS) {
        showToast("Arquivo baixado! Toque no arquivo para adicionar ao Calendário do iOS.");
      } else {
        showToast("Arquivo baixado! Abra o arquivo para adicionar ao Google Calendar.");
      }
    } else {
      const link = document.createElement('a');
      link.href = url;
      link.download = 'desperta.ics';
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => {
        window.URL.revokeObjectURL(url);
      }, 100);

      showToast("Evento salvo! Abra o arquivo para adicionar ao seu calendário.");
    }
  };

  const editionHeading = (align: "center" | "left") => (
    <div className={align === "center" ? "text-center mb-8 md:hidden" : "hidden md:block text-left mb-6"}>
      <p className="[font-family:'Raleway',Helvetica] text-xs md:text-sm font-medium uppercase tracking-[0.28em] text-[#c56a1a] mb-2">
        Bem-vindo(a) ao
      </p>
      <h1 className="[font-family:'Raleway',Helvetica] font-medium text-[#6d4c30] text-4xl md:text-6xl leading-tight">
        Desperta Gênesis
      </h1>
      <p className="[font-family:'Raleway',Helvetica] font-medium text-[#6d4c30] text-sm md:text-xl tracking-wide mt-3">
        <span className="block md:inline">24 JAN 2027 · A PARTIR DAS 4H</span>
        <span className="hidden md:inline"> · </span>
        <span className="block md:inline">PRAIA DO CAMPECHE</span>
      </p>
      <p className="[font-family:'Raleway',Helvetica] text-[#8e5013] text-sm md:text-base mt-2">
        De sábado para domingo, 24 de janeiro de 2027, às 4h
      </p>
    </div>
  );

  return (
    <div className="relative w-full bg-[#fffbf6] scroll-smooth">
      <header className="relative w-full">
        <img
          className="w-full h-auto object-cover md:hidden"
          alt="Desperta - Um Encontro com Deus ao Nascer do Sol"
          src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/bannermobile.jpg"
        />
        <img
          className="hidden md:block w-full h-auto object-cover"
          alt="Desperta - Um Encontro com Deus ao Nascer do Sol"
          src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/bannerdesktop2.png"
        />
      </header>

      <nav
        aria-label="Nesta página"
        className="sticky top-0 z-40 border-b border-[#eadcc8] bg-[#fffbf6]/95 backdrop-blur-sm"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <a
            href="#encontro"
            className="[font-family:'Raleway',Helvetica] text-xs md:text-sm font-medium tracking-[0.2em] text-[#6d4c30]"
          >
            DESPERTA
          </a>
          <div className="flex items-center gap-3 md:gap-6">
            <a
              href="#lembrar"
              className="[font-family:'Raleway',Helvetica] text-xs md:text-sm text-[#6d4c30] hover:text-[#8e5013]"
            >
              Antes de ir
            </a>
            <a
              href="#como-chegar"
              className="[font-family:'Raleway',Helvetica] text-xs md:text-sm text-[#6d4c30] hover:text-[#8e5013]"
            >
              Como chegar
            </a>
            <a
              href="#loja"
              className="[font-family:'Raleway',Helvetica] rounded-full bg-[#8e5013] px-4 py-2 text-xs md:text-sm font-medium text-white hover:bg-[#6d4c30]"
            >
              Loja
            </a>
          </div>
        </div>
      </nav>

      <section id="encontro" className="relative scroll-mt-16 py-8 md:py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {editionHeading("center")}

          <div className="md:grid md:grid-cols-2 md:gap-8 md:items-center">
            <div className="space-y-3 md:space-y-4 [font-family:'Raleway',Helvetica] text-[#513b2d] text-sm md:text-xl leading-relaxed text-left mb-8 md:mb-0 px-2">
              {editionHeading("left")}
              <p>
                O <span className="font-bold italic">Desperta</span> é um convite para
                ir além da rotina — um momento de pausa, silêncio e reconexão
                com o divino.
              </p>
              <p>
                Enquanto o sol nasce e o mar reflete a luz do dia, somos
                convidados a <span className="font-bold italic">olhar pra dentro</span>
                , respirar fundo e abrir espaço para ouvir a voz de Deus.
              </p>
              <p>
                É um tempo de louvor, escuta e reflexão, cercado pela natureza,
                onde o amanhecer se torna um lembrete:{" "}
                <span className="font-bold italic">
                  existe algo novo para a sua vida.
                </span>
              </p>
              <p>
                Mais do que um evento, o Desperta é{" "}
                <span className="font-bold">uma experiência</span>{" "}
                <span className="font-bold italic">
                  espiritual coletiva — um despertar da alma para o amor, para a
                  esperança e a fé que transformam.
                </span>
              </p>
              <p>
                Não é preciso ter religião, apenas traga{" "}
                <span className="font-bold">um coração</span>{" "}
                <span className="font-bold italic">
                  disposto a buscar algo maior e venha viver o nascer do sol em
                  família.
                </span>
              </p>
            </div>

            <div className="relative max-w-sm mx-auto md:max-w-none px-4 md:px-0">
              <div className="w-full rounded-3xl overflow-hidden shadow-lg">
                <video
                  className="w-full aspect-[9/16] max-h-[600px] object-cover"
                  controls
                  preload="none"
                  poster="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/lazyload.png"
                >
                  <source src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/Despertaold.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="lembrar" className="relative scroll-mt-16 bg-white py-10 md:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 md:mb-10">
            <p className="[font-family:'Raleway',Helvetica] text-xs md:text-sm font-medium uppercase tracking-[0.28em] text-[#c56a1a] mb-3">
              Desperta Gênesis
            </p>
            <h2 className="[font-family:'Raleway',Helvetica] font-medium text-[#6d4c30] text-3xl md:text-5xl">
              Importante lembrar
            </h2>
            <p className="[font-family:'Raleway',Helvetica] text-[#513b2d] text-sm md:text-lg mt-3 max-w-2xl mx-auto">
              Um encontro gratuito, ao ar livre, de sábado para domingo. Chegue com calma e de coração aberto.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {reminders.map((item) => (
              <article key={item.n} className="rounded-2xl bg-[#fffbf6] px-5 py-5 md:px-6 md:py-6 shadow-sm">
                <p className="[font-family:'Raleway',Helvetica] text-sm font-medium text-[#c56a1a] mb-2">{item.n}</p>
                <h3 className="[font-family:'Raleway',Helvetica] font-medium text-[#6d4c30] text-lg md:text-xl mb-1">
                  {item.title}
                </h3>
                <p className="[font-family:'Raleway',Helvetica] text-[#513b2d] text-sm md:text-base leading-relaxed">
                  {item.text}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={handleSaveToCalendar}
              className="[font-family:'Raleway',Helvetica] rounded-full border border-[#8e5013] px-6 py-3 text-sm md:text-base font-medium text-[#8e5013] hover:bg-[#8e5013] hover:text-white transition-colors"
            >
              Salvar na agenda · 24 jan, 4h
            </button>
          </div>
        </div>
      </section>

      <section className="relative py-8 md:py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="[font-family:'Raleway',Helvetica] font-normal text-[#6d4c30] text-xl md:text-3xl text-center mb-6 md:mb-8">
            Depoimento de quem participou
          </h2>

          <div className="md:hidden relative w-full max-w-4xl mx-auto overflow-hidden rounded-lg shadow-lg">
            <button
              onClick={() => scrollTestimonials('left')}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-8 h-8 text-white drop-shadow-lg" strokeWidth={3} />
            </button>
            <button
              onClick={() => scrollTestimonials('right')}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-8 h-8 text-white drop-shadow-lg" strokeWidth={3} />
            </button>
            <div ref={testimonialScrollRef} className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide">
              <div className="flex-shrink-0 w-full snap-center">
                <img
                  className="w-full h-auto object-contain"
                  alt="Testimonial 1"
                  src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo1.jpg"
                />
              </div>
              <div className="flex-shrink-0 w-full snap-center">
                <img
                  className="w-full h-auto object-contain"
                  alt="Testimonial 2"
                  src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo2.jpg"
                />
              </div>
              <div className="flex-shrink-0 w-full snap-center">
                <img
                  className="w-full h-auto object-contain"
                  alt="Testimonial 3"
                  src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo3.jpg"
                />
              </div>
              <div className="flex-shrink-0 w-full snap-center">
                <img
                  className="w-full h-auto object-contain"
                  alt="Testimonial 4"
                  src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo4.jpg"
                />
              </div>
              <div className="flex-shrink-0 w-full snap-center">
                <img
                  className="w-full h-auto object-contain"
                  alt="Testimonial 5"
                  src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo5.jpg"
                />
              </div>
              <div className="flex-shrink-0 w-full snap-center">
                <img
                  className="w-full h-auto object-contain"
                  alt="Testimonial 6"
                  src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo6.jpg"
                />
              </div>
              <div className="flex-shrink-0 w-full snap-center">
                <img
                  className="w-full h-auto object-contain"
                  alt="Testimonial 7"
                  src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo7.jpg"
                />
              </div>
              <div className="flex-shrink-0 w-full snap-center">
                <img
                  className="w-full h-auto object-contain"
                  alt="Testimonial 8"
                  src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo8.jpg"
                />
              </div>
              <div className="flex-shrink-0 w-full snap-center">
                <img
                  className="w-full h-auto object-contain"
                  alt="Testimonial 9"
                  src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo9.jpg"
                />
              </div>
              <div className="flex-shrink-0 w-full snap-center">
                <img
                  className="w-full h-auto object-contain"
                  alt="Testimonial 10"
                  src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo10.jpg"
                />
              </div>
              <div className="flex-shrink-0 w-full snap-center">
                <img
                  className="w-full h-auto object-contain"
                  alt="Testimonial 11"
                  src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo11.jpg"
                />
              </div>
              <div className="flex-shrink-0 w-full snap-center">
                <img
                  className="w-full h-auto object-contain"
                  alt="Testimonial 12"
                  src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo12.jpg"
                />
              </div>
            </div>
          </div>

          <div className="hidden md:block relative max-w-6xl mx-auto">
            <button
              onClick={() => scrollDesktopTestimonials('left')}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 transition-all"
              aria-label="Previous testimonials"
            >
              <ChevronLeft className="w-8 h-8 text-white drop-shadow-lg" strokeWidth={3} />
            </button>
            <button
              onClick={() => scrollDesktopTestimonials('right')}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 transition-all"
              aria-label="Next testimonials"
            >
              <ChevronRight className="w-8 h-8 text-white drop-shadow-lg" strokeWidth={3} />
            </button>
            <div ref={desktopTestimonialScrollRef} className="overflow-x-auto snap-x snap-mandatory scrollbar-hide">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-[calc(33.333%-1rem)] snap-start rounded-lg overflow-hidden shadow-lg">
                  <img
                    className="w-full h-auto object-contain"
                    alt="Testimonial 1"
                    src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo1.jpg"
                  />
                </div>
                <div className="flex-shrink-0 w-[calc(33.333%-1rem)] snap-start rounded-lg overflow-hidden shadow-lg">
                  <img
                    className="w-full h-auto object-contain"
                    alt="Testimonial 2"
                    src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo2.jpg"
                  />
                </div>
                <div className="flex-shrink-0 w-[calc(33.333%-1rem)] snap-start rounded-lg overflow-hidden shadow-lg">
                  <img
                    className="w-full h-auto object-contain"
                    alt="Testimonial 3"
                    src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo3.jpg"
                  />
                </div>
                <div className="flex-shrink-0 w-[calc(33.333%-1rem)] snap-start rounded-lg overflow-hidden shadow-lg">
                  <img
                    className="w-full h-auto object-contain"
                    alt="Testimonial 4"
                    src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo4.jpg"
                  />
                </div>
                <div className="flex-shrink-0 w-[calc(33.333%-1rem)] snap-start rounded-lg overflow-hidden shadow-lg">
                  <img
                    className="w-full h-auto object-contain"
                    alt="Testimonial 5"
                    src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo5.jpg"
                  />
                </div>
                <div className="flex-shrink-0 w-[calc(33.333%-1rem)] snap-start rounded-lg overflow-hidden shadow-lg">
                  <img
                    className="w-full h-auto object-contain"
                    alt="Testimonial 6"
                    src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo6.jpg"
                  />
                </div>
                <div className="flex-shrink-0 w-[calc(33.333%-1rem)] snap-start rounded-lg overflow-hidden shadow-lg">
                  <img
                    className="w-full h-auto object-contain"
                    alt="Testimonial 7"
                    src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo7.jpg"
                  />
                </div>
                <div className="flex-shrink-0 w-[calc(33.333%-1rem)] snap-start rounded-lg overflow-hidden shadow-lg">
                  <img
                    className="w-full h-auto object-contain"
                    alt="Testimonial 8"
                    src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo8.jpg"
                  />
                </div>
                <div className="flex-shrink-0 w-[calc(33.333%-1rem)] snap-start rounded-lg overflow-hidden shadow-lg">
                  <img
                    className="w-full h-auto object-contain"
                    alt="Testimonial 9"
                    src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo9.jpg"
                  />
                </div>
                <div className="flex-shrink-0 w-[calc(33.333%-1rem)] snap-start rounded-lg overflow-hidden shadow-lg">
                  <img
                    className="w-full h-auto object-contain"
                    alt="Testimonial 10"
                    src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo10.jpg"
                  />
                </div>
                <div className="flex-shrink-0 w-[calc(33.333%-1rem)] snap-start rounded-lg overflow-hidden shadow-lg">
                  <img
                    className="w-full h-auto object-contain"
                    alt="Testimonial 11"
                    src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo11.jpg"
                  />
                </div>
                <div className="flex-shrink-0 w-[calc(33.333%-1rem)] snap-start rounded-lg overflow-hidden shadow-lg">
                  <img
                    className="w-full h-auto object-contain"
                    alt="Testimonial 12"
                    src="https://mistyrose-partridge-658178.hostingersite.com/wp-content/uploads/2025/11/depo12.jpg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-8 md:py-12 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="[font-family:'Raleway',Helvetica] font-normal text-[#6d4c30] text-xl md:text-3xl text-center mb-6 md:mb-8">
            Edições anteriores
          </h2>
          <div className="md:hidden flex flex-col">
            {galleryImages.map((image, index) => (
              <div key={index} className="w-screen relative left-1/2 right-1/2 -mx-[50vw]">
                <img
                  className="w-full h-auto object-cover"
                  alt={image.alt}
                  src={image.src}
                />
              </div>
            ))}
          </div>
          <div className="hidden md:flex md:flex-col">
            {desktopGalleryImages.map((image, index) => (
              <div key={index} className="w-screen relative left-1/2 right-1/2 -mx-[50vw]">
                <img
                  className="w-full h-auto object-cover"
                  alt={image.alt}
                  src={image.src}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="como-chegar" className="relative scroll-mt-16 py-10 md:py-16 px-4 bg-[#e8dcc8]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6 md:mb-8">
            <p className="[font-family:'Raleway',Helvetica] text-xs md:text-sm font-medium uppercase tracking-[0.28em] text-[#8e5013] mb-3">
              Como chegar
            </p>
            <h2 className="[font-family:'Raleway',Helvetica] font-medium text-[#6d4c30] text-2xl md:text-4xl mb-2 px-4">
              Acesso exclusivo pela<br />
              Av. Pequeno Príncipe
            </h2>
            <p className="[font-family:'Raleway',Helvetica] text-[#513b2d] text-sm md:text-lg mb-6">
              à direita · Praia do Campeche · Florianópolis
            </p>
            <div className="max-w-xl mx-auto">
              <img
                className="w-full h-auto rounded-2xl shadow-md"
                alt="Mapa ilustrado: acesso exclusivo pela Av. Pequeno Príncipe, à direita, até a Praia do Campeche"
                src="/Captura_de_tela_2026-03-10_100355.png"
              />
              <a
                href="https://www.google.com/maps/search/?api=1&query=Av.+Pequeno+Pr%C3%ADncipe+3348,+Campeche,+Florian%C3%B3polis"
                target="_blank"
                rel="noopener noreferrer"
                className="[font-family:'Raleway',Helvetica] mt-6 inline-flex items-center justify-center rounded-full border border-[#8e5013] bg-white px-6 py-3 text-sm md:text-base font-medium text-[#8e5013] hover:bg-[#8e5013] hover:text-white transition-colors"
              >
                Abrir no Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="loja" className="relative scroll-mt-16 bg-white py-12 md:py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
            <SunriseMark className="mx-auto mb-4 h-14 w-20" />
            <p className="[font-family:'Raleway',Helvetica] text-xs md:text-sm font-medium uppercase tracking-[0.28em] text-[#c56a1a] mb-3">
              Surf Shop House
            </p>
            <h2 className="[font-family:'Raleway',Helvetica] font-medium text-[#6d4c30] text-3xl md:text-5xl leading-tight">
              Vista a Coleção Desperta
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-[#f8d36a] via-[#f4a24a] to-[#e8832a]" />
            <p className="[font-family:'Raleway',Helvetica] text-[#513b2d] text-sm md:text-lg leading-relaxed mt-5">
              A loja da Surf House separou camisetas, bonés e a ecobag do Desperta para você levar o movimento no corpo. Escolha a sua peça, chegue no Gênesis com a gente e deixe o nascer do sol continuar no dia a dia.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {shopProducts.map((product) => (
              <a
                key={product.handle}
                href={productUrl(product.handle)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#ead9c4] bg-[#fffbf6] shadow-sm transition-shadow hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8e5013]"
              >
                <div className="aspect-square overflow-hidden bg-white">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-contain p-3 md:p-5 transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col px-3 py-4 md:px-4 md:py-5">
                  <h3 className="[font-family:'Raleway',Helvetica] font-medium text-[#6d4c30] text-sm md:text-base leading-snug">
                    {product.name}
                  </h3>
                  <p className="[font-family:'Raleway',Helvetica] font-medium text-[#8e5013] text-base md:text-lg mt-2">
                    {product.price}
                  </p>
                  <span className="[font-family:'Raleway',Helvetica] mt-auto pt-3 text-xs md:text-sm text-[#c56a1a]">
                    Ver na loja
                  </span>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-10 md:mt-14 text-center">
            <a
              href={storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="[font-family:'Raleway',Helvetica] inline-flex items-center justify-center rounded-full bg-[#8e5013] px-8 py-4 text-base md:text-lg font-medium text-white shadow-md transition-colors hover:bg-[#6d4c30] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6d4c30]"
            >
              Visitar a Surf Shop House
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-[#f3d7b0] text-[#6d4c30]">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-12 text-center md:py-14">
          <SunriseMark className="mb-4 h-12 w-16" />
          <p className="[font-family:'Raleway',Helvetica] text-lg md:text-xl font-medium tracking-[0.16em]">
            SURF HOUSE
          </p>
          <p className="[font-family:'Raleway',Helvetica] mt-1 text-xs font-medium uppercase tracking-[0.22em]">
            Comunidade Cristã
          </p>
          <p className="[font-family:'Raleway',Helvetica] mt-5 max-w-xl text-sm md:text-base leading-relaxed">
            O Desperta é uma iniciativa da Surf House Comunidade Cristã.
            <br />
            Venha nos conhecer — R. Jardim dos Eucaliptos, 36 · Campeche, Florianópolis.
          </p>
          <p className="[font-family:'Raleway',Helvetica] mt-6 text-sm">
            © {new Date().getFullYear()} Surf House Comunidade Cristã. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
};
