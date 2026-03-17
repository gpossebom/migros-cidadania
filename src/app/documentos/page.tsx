export default function DocumentosPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f6f6f8] font-sans text-slate-900 transition-colors duration-300 dark:bg-[#101622] dark:text-slate-100">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-[#f6f6f8] px-4 py-3 dark:border-slate-800 dark:bg-[#101622] md:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="size-8 text-primary">
              <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z"></path>
              </svg>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Migros</h2>
          </div>
          <nav className="hidden items-center gap-8 md:flex">
            <a href="#" className="text-sm font-medium text-slate-600 transition-colors hover:text-primary dark:text-slate-400 dark:hover:text-primary">Início</a>
            <a href="#" className="border-b-2 border-primary pb-1 text-sm font-bold text-primary">Documentos</a>
            <a href="#" className="text-sm font-medium text-slate-600 transition-colors hover:text-primary dark:text-slate-400 dark:hover:text-primary">Perfil</a>
          </nav>
          <div className="flex items-center gap-3">
            <button className="rounded-lg p-2 text-slate-700 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <div className="h-8 w-px bg-slate-200 dark:border-slate-800"></div>
            <div className="ml-2 flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold">João Silva</p>
                <p className="text-xs text-slate-500">Cliente Ouro</p>
              </div>
              <div className="flex size-10 items-center justify-center overflow-hidden rounded-full border-2 border-primary bg-primary/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="h-full w-full object-cover"
                  data-alt="User profile picture of João Silva"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd0m5yhH4u2HVSnDdaEEspmxm3iJl8bwGOwb9Eq22o2rjcqCV8c0NP6Lw--_8mu8JPrJt-1axrhB_0GVdvadXry9NqJ5-01C_bVh98JPXVbFlN_TuY0Ea4FfZv7peoxFm5OxmjA01018Ji6I8bCbmJF_tTjEG8Z5qQlxIFKd4JHGaLbw-sLMntYLYSh3-lzoy-0ktr5J6Gj3TxT3LYhOoOrEbVonFqDwObiBFpdkqCrnLPUlXwAjtnP9gAnXRrPiJKz0ZoGX96fbI"
                  alt="Profile"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 md:px-10">
        {/* Header Section */}
        <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100 md:text-4xl">
              Meus Documentos - Cliente
            </h1>
            <p className="max-w-2xl text-slate-500 dark:text-slate-400">
              Gerencie e envie seus documentos oficiais com facilidade. Mantenha seus dados atualizados para agilizar seus processos.
            </p>
          </div>
          <button className="shadow-primary/20 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-white shadow-lg transition-all hover:bg-primary/90">
            <span className="material-symbols-outlined">upload_file</span>
            Enviar Novo Documento
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="no-scrollbar mb-8 flex overflow-x-auto border-b border-slate-200 dark:border-slate-800">
          <button className="whitespace-nowrap border-b-2 border-primary px-6 py-4 text-sm font-bold text-primary">
            Todos os Documentos
          </button>
          <button className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
            Verificados
          </button>
          <button className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
            Pendentes
          </button>
          <button className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
            Ação Necessária
          </button>
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Document 1: Passport */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-start justify-between">
              <div className="rounded-lg bg-blue-50 p-3 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                <span className="material-symbols-outlined text-3xl">travel</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700 dark:bg-green-900/30 dark:text-green-400">
                <span className="size-2 rounded-full bg-green-500"></span>
                Verificado
              </span>
            </div>
            <h3 className="mb-1 text-lg font-bold">Passaporte</h3>
            <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">Enviado em 12 de Out, 2023</p>
            <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
              <button className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                <span className="material-symbols-outlined text-lg">visibility</span> Visualizar
              </button>
              <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <span className="material-symbols-outlined">more_vert</span>
              </button>
            </div>
          </div>

          {/* Document 2: Birth Certificate */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-start justify-between">
              <div className="rounded-lg bg-purple-50 p-3 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400">
                <span className="material-symbols-outlined text-3xl">child_care</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                <span className="size-2 rounded-full bg-amber-500"></span>
                Pendente
              </span>
            </div>
            <h3 className="mb-1 text-lg font-bold">Certidão de Nascimento</h3>
            <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">Enviado em 28 de Out, 2023</p>
            <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
              <button className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                <span className="material-symbols-outlined text-lg">visibility</span> Visualizar
              </button>
              <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <span className="material-symbols-outlined">more_vert</span>
              </button>
            </div>
          </div>

          {/* Document 3: Marriage Certificate */}
          <div className="relative rounded-xl border-2 border-red-200 bg-white p-5 transition-shadow hover:shadow-md dark:border-red-900/30 dark:bg-slate-900">
            <div className="mb-4 flex items-start justify-between">
              <div className="rounded-lg bg-pink-50 p-3 text-pink-600 dark:bg-pink-900/20 dark:text-pink-400">
                <span className="material-symbols-outlined text-3xl">favorite</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700 dark:bg-red-900/30 dark:text-red-400">
                <span className="size-2 rounded-full bg-red-500"></span>
                Ação Requerida
              </span>
            </div>
            <h3 className="mb-1 text-lg font-bold text-red-700 dark:text-red-400">Certidão de Casamento</h3>
            <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">Foto ilegível, por favor reenvie.</p>
            <div className="mt-auto flex items-center justify-between border-t border-red-50 pt-4 dark:border-red-900/20">
              <button className="rounded-lg bg-primary/10 px-4 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary/20">
                Corrigir agora
              </button>
              <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <span className="material-symbols-outlined">more_vert</span>
              </button>
            </div>
          </div>

          {/* Document 4: Identification Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-start justify-between">
              <div className="rounded-lg bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400">
                <span className="material-symbols-outlined text-3xl">badge</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700 dark:bg-green-900/30 dark:text-green-400">
                <span className="size-2 rounded-full bg-green-500"></span>
                Verificado
              </span>
            </div>
            <h3 className="mb-1 text-lg font-bold">Documento de Identidade (RG)</h3>
            <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">Enviado em 05 de Jul, 2023</p>
            <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
              <button className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                <span className="material-symbols-outlined text-lg">visibility</span> Visualizar
              </button>
              <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <span className="material-symbols-outlined">more_vert</span>
              </button>
            </div>
          </div>

          {/* Empty State / Add Placeholder */}
          <div className="group flex min-h-[220px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 p-5 text-center transition-colors hover:border-primary dark:border-slate-800">
            <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-slate-100 transition-colors group-hover:bg-primary/10 dark:bg-slate-800">
              <span className="material-symbols-outlined text-slate-400 group-hover:text-primary">add</span>
            </div>
            <p className="font-bold text-slate-600 group-hover:text-primary dark:text-slate-400">Novo Documento</p>
            <p className="text-xs text-slate-400">PDF, JPG ou PNG</p>
          </div>
        </div>

        {/* Guidelines Section */}
        <section className="mt-16 rounded-2xl border border-primary/10 bg-primary/5 p-6 md:p-8 dark:bg-primary/10">
          <div className="flex items-start gap-4">
            <div className="rounded-lg bg-primary p-2 text-white">
              <span className="material-symbols-outlined">info</span>
            </div>
            <div>
              <h2 className="mb-2 text-lg font-bold">Instruções para envio</h2>
              <ul className="grid gap-4 text-sm text-slate-600 dark:text-slate-400 md:grid-cols-2">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-primary">check_circle</span>
                  Os documentos devem estar legíveis e sem cortes.
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-primary">check_circle</span>
                  Formatos aceitos: PDF, JPEG e PNG (máximo 10MB).
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-primary">check_circle</span>
                  Documentos coloridos são preferenciais para verificação rápida.
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-primary">check_circle</span>
                  A verificação leva em média 2 a 3 dias úteis.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-12 border-t border-slate-200 bg-white px-4 py-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2 opacity-50">
            <div className="size-6 text-slate-900 dark:text-slate-100">
              <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z"></path>
              </svg>
            </div>
            <span className="font-bold">Migros App</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-xs text-slate-500 transition-colors hover:text-primary">Ajuda &amp; Suporte</a>
            <a href="#" className="text-xs text-slate-500 transition-colors hover:text-primary">Privacidade</a>
            <a href="#" className="text-xs text-slate-500 transition-colors hover:text-primary">Termos de Uso</a>
          </div>
          <p className="text-xs text-slate-400">© 2023 Migros - Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
