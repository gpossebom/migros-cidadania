import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-[#f6f6f8] text-slate-900">
      <div className="flex flex-col h-full grow">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-200 bg-[#f6f6f8]/80 px-6 py-4 backdrop-blur-md md:px-20 lg:px-40">
          <div className="flex items-center gap-3 text-primary">
            <span className="material-symbols-outlined text-3xl">database</span>
            <h2 className="text-xl font-bold leading-tight tracking-[-0.015em] text-slate-900">Migros</h2>
          </div>
          <div className="flex flex-1 items-center justify-end gap-4 md:gap-8">
            <nav className="hidden items-center gap-8 md:flex">
              <a className="text-sm font-medium text-slate-700 transition-colors hover:text-primary" href="#servicos">Serviços</a>
              <a className="text-sm font-medium text-slate-700 transition-colors hover:text-primary" href="#sobre">Sobre</a>
              <a className="text-sm font-medium text-slate-700 transition-colors hover:text-primary" href="#depoimentos">Depoimentos</a>
              <a className="text-sm font-medium text-slate-700 transition-colors hover:text-primary" href="#faq">FAQ</a>
            </nav>
            <Link href="/login">
              <Button className="font-bold min-w-[100px]">Entrar</Button>
            </Link>
          </div>
        </header>

        <main className="flex-1">
          {/* Hero Section */}
          <div className="px-6 py-12 md:px-20 md:py-20 lg:px-40">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
              <div className="flex flex-col gap-6 lg:w-1/2">
                <div className="flex flex-col gap-4">
                  <h1 className="text-4xl font-black leading-[1.1] tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
                    Sua jornada para a cidadania começa aqui.
                  </h1>
                  <p className="max-w-lg text-base text-slate-600 md:text-lg">
                    Especialistas em mobilidade global e processos de cidadania com segurança, agilidade e suporte completo em nosso novo aplicativo.
                  </p>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Link href="/login">
                    <Button className="min-w-[160px] h-12 text-base">Começar Agora</Button>
                  </Link>
                  <Button variant="secondary" className="min-w-[160px] h-12 text-base transition-all hover:bg-slate-300">Agendar Consulta</Button>
                </div>
              </div>
              <div className="lg:w-1/2">
                <div 
                  className="w-full aspect-[4/3] rounded-2xl border border-slate-200 bg-primary/10 bg-cover bg-center shadow-2xl" 
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCxbkd_Kevgk4OJOXi35vdHtmSypSwtNWTCGnCHrKTKCEXz6U-2bfekpAB43QGnQsrKSbYlIuEYGiUqCSpjZkFXvbViwcngXGywgaSs67nxaLLHo5FikaRposCBRa4rpsmBZrfHVvmD9-4vM9xNOsM3e94TFnR6B6mHAMVdccqGOwyhmUZlphVhC5vfuU98kQq0BFvT_ooCeH1zUWTVEeLePHMm0U92IpMZyWGSUdnaLcU8nEa-PdKq8lzzdB_ss6RTMlXevq5RiQM")' }}
                ></div>
              </div>
            </div>
          </div>

          {/* Services Section */}
          <section className="bg-white/50 px-6 py-16 md:px-20 lg:px-40" id="servicos">
            <h2 className="mb-10 text-center text-3xl font-bold text-slate-900 md:text-left">Soluções completas em imigração</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-[#f6f6f8] p-6 transition-all hover:shadow-lg">
                <div className="w-fit rounded-lg bg-primary/10 p-3 text-primary">
                  <span className="material-symbols-outlined text-3xl">badge</span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold text-slate-900">Dupla Cidadania</h3>
                  <p className="text-sm leading-relaxed text-slate-600">Assessoria completa para processos de cidadania italiana, portuguesa e espanhola, do levantamento à finalização.</p>
                </div>
              </div>
              <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-[#f6f6f8] p-6 transition-all hover:shadow-lg">
                <div className="w-fit rounded-lg bg-primary/10 p-3 text-primary">
                  <span className="material-symbols-outlined text-3xl">description</span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold text-slate-900">Vistos de Residência</h3>
                  <p className="text-sm leading-relaxed text-slate-600">Orientação especializada para vistos de investidor, trabalho remoto, aposentados e reagrupamento familiar.</p>
                </div>
              </div>
              <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-[#f6f6f8] p-6 transition-all hover:shadow-lg">
                <div className="w-fit rounded-lg bg-primary/10 p-3 text-primary">
                  <span className="material-symbols-outlined text-3xl">translate</span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold text-slate-900">Tradução Juramentada</h3>
                  <p className="text-sm leading-relaxed text-slate-600">Serviços de tradução técnica e juramentada reconhecidos internacionalmente para todos os seus documentos.</p>
                </div>
              </div>
            </div>
          </section>

          {/* About Section */}
          <section className="px-6 py-20 md:px-20 lg:px-40" id="sobre">
            <div className="flex flex-col items-center gap-12 lg:flex-row">
              <div className="flex flex-col gap-6 lg:w-1/2">
                <h2 className="text-4xl font-bold leading-tight text-slate-900">Compromisso com a sua nova cidadania</h2>
                <p className="text-lg text-slate-600">
                  Na Migros, unimos tradição e modernidade para transformar seu sonho de mobilidade em realidade. Com nossa nova plataforma digital, você acompanha cada passo do seu processo em tempo real.
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">verified_user</span>
                    <span className="font-semibold text-slate-900">Transparência Total</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">work</span>
                    <span className="font-semibold text-slate-900">Equipe Especializada</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">schedule</span>
                    <span className="font-semibold text-slate-900">Processos Ágeis</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">language</span>
                    <span className="font-semibold text-slate-900">Presença Global</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-center lg:w-1/2">
                <div className="relative w-full max-w-[400px]">
                  <div className="absolute -inset-4 rounded-full bg-primary/20 blur-3xl"></div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="Modern professional office setting with legal expert" className="relative rounded-2xl border border-slate-200 shadow-xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnsrXhg0N7vU9ETLtoB4TY7vZMIs5HPbwyKoxhWtBl-MymuURsAUZJMo5Hzq0r0jJEenWqvQT6cXORYR28SU1sXH4nVuDpbgzFToleH0_cu2MHLRJTDhwptdAlnMdkzNkg2RKCk391MN_dV18q9Aj-EyQGPVDORvk9pY-2A2oxPJqV08hDzhzRYmQlbO40iV0jmo9WrRBz_HyUlLqhgyDtpdnM-qqBx5QJ0RaKoQOZNvkTBrs2roQmGig3NVejLgI_fBsdBsTOo5Q" />
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="px-6 py-20 md:px-20 lg:px-40" id="faq">
            <div className="mx-auto max-w-3xl">
              <h2 className="mb-10 text-center text-3xl font-bold text-slate-900">Dúvidas Frequentes</h2>
              <div className="flex flex-col gap-4">
                <details className="group overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <summary className="flex cursor-pointer list-none items-center justify-between p-6 font-bold text-slate-900">
                    Quanto tempo leva um processo de cidadania?
                    <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                  </summary>
                  <div className="p-6 pt-0 text-slate-600">
                    O tempo varia de acordo com o país e a via escolhida (administrativa ou judicial). Em média, processos italianos podem levar de 6 a 24 meses.
                  </div>
                </details>
                <details className="group overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <summary className="flex cursor-pointer list-none items-center justify-between p-6 font-bold text-slate-900">
                    Quais documentos são necessários?
                    <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                  </summary>
                  <div className="p-6 pt-0 text-slate-600">
                    Geralmente são necessárias certidões de nascimento, casamento e óbito de toda a linha ascendente até o antepassado estrangeiro. Nossa equipe faz a busca e análise completa.
                  </div>
                </details>
                <details className="group overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <summary className="flex cursor-pointer list-none items-center justify-between p-6 font-bold text-slate-900">
                    A Migros atende apenas brasileiros?
                    <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                  </summary>
                  <div className="p-6 pt-0 text-slate-600">
                    Não, atendemos clientes de diversas nacionalidades que buscam mobilidade global, residência na Europa ou cidadania por descendência.
                  </div>
                </details>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-slate-900 px-6 py-16 text-slate-400 md:px-20 lg:px-40">
          <div className="mb-12 grid grid-cols-1 gap-12 border-b border-slate-800 pb-12 md:grid-cols-4">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3 text-white">
                <span className="material-symbols-outlined text-3xl">database</span>
                <h2 className="text-xl font-bold tracking-tight">Migros</h2>
              </div>
              <p className="text-sm leading-relaxed">
                Sua parceira de confiança em mobilidade global. Transformamos burocracia em liberdade.
              </p>
            </div>
            <div>
              <h3 className="mb-6 font-bold text-white">Links Rápidos</h3>
              <ul className="flex flex-col gap-4 text-sm">
                <li><a className="transition-colors hover:text-white" href="#servicos">Serviços</a></li>
                <li><a className="transition-colors hover:text-white" href="#sobre">Sobre Nós</a></li>
                <li><a className="transition-colors hover:text-white" href="#depoimentos">Depoimentos</a></li>
                <li><a className="transition-colors hover:text-white" href="#faq">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-6 font-bold text-white">Serviços</h3>
              <ul className="flex flex-col gap-4 text-sm">
                <li><a className="transition-colors hover:text-white" href="#">Cidadania Italiana</a></li>
                <li><a className="transition-colors hover:text-white" href="#">Cidadania Portuguesa</a></li>
                <li><a className="transition-colors hover:text-white" href="#">Vistos Europeus</a></li>
                <li><a className="transition-colors hover:text-white" href="#">Apostilamento</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-6 font-bold text-white">Contato</h3>
              <ul className="flex flex-col gap-4 text-sm">
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-sm text-primary">mail</span>
                  contato@migroscidadania.com.br
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-sm text-primary">call</span>
                  +55 (11) 99999-9999
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col items-center justify-between gap-6 text-xs uppercase tracking-widest md:flex-row">
            <p>© 2024 Migros Mobilidade Global. Todos os direitos reservados.</p>
            <div className="flex gap-8">
              <a className="transition-colors hover:text-white" href="#">Privacidade</a>
              <a className="transition-colors hover:text-white" href="#">Termos de Uso</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
