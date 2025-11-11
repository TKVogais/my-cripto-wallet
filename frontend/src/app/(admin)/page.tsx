'use client'

import {
  Lock,
  Wallet,
  BarChart3,
  Globe2,
  Rocket,
  CheckCircle2,
  Wrench,
  NotebookPen,
} from "lucide-react";

export default function RoadmapPage() {
  const versions = [
    { version: "1.0.0", title: "Lançamento Inicial", icon: <Rocket className="text-blue-500 w-6 h-6" />, status: "Concluído", color: "border-green-500", badgeColor: "bg-green-100 text-green-700 border-green-400", badgeIcon: <CheckCircle2 className="w-4 h-4 text-green-600" />, features: ["Exibição de dados de criptomoedas em tempo real", "Interface moderna e responsiva com modo escuro", "Base otimizada para expansão futura", "Identidade visual e logo oficiais do projeto"] },
    { version: "1.1.0", title: "Carteira Simulada", icon: <Wallet className="text-emerald-500 w-6 h-6" />, status: "Em Desenvolvimento", color: "border-yellow-400", badgeColor: "bg-yellow-100 text-yellow-800 border-yellow-400", badgeIcon: <Wrench className="w-4 h-4 text-yellow-600" />, features: ["Criação de carteira virtual simulada", "Watchlist personalizada de moedas favoritas", "Gráficos interativos de histórico de preços", "Atualização automática de dados"] },
    { version: "1.2.0", title: "Autenticação e Perfis", icon: <Lock className="text-yellow-500 w-6 h-6" />, status: "Planejado", color: "border-gray-500", badgeColor: "bg-gray-100 text-gray-700 border-gray-300", badgeIcon: <NotebookPen className="w-4 h-4 text-gray-600" />, features: ["Login com Google e WalletConnect", "Perfil com preferências salvas", "Sincronização entre dispositivos", "Painel de controle pessoal"] },
    { version: "1.3.0", title: "Carteira Real e Conexão Web3", icon: <Wallet className="text-purple-500 w-6 h-6" />, status: "Planejado", color: "border-gray-500", badgeColor: "bg-gray-100 text-gray-700 border-gray-300", badgeIcon: <NotebookPen className="w-4 h-4 text-gray-600" />, features: ["Conexão com carteiras reais (Metamask, TrustWallet)", "Envio e recebimento de criptomoedas", "Saldos e histórico de transações reais", "Assinatura local de transações seguras"] },
    { version: "2.0.0", title: "Inteligência e Insights", icon: <BarChart3 className="text-pink-500 w-6 h-6" />, status: "Planejado", color: "border-gray-500", badgeColor: "bg-gray-100 text-gray-700 border-gray-300", badgeIcon: <NotebookPen className="w-4 h-4 text-gray-600" />, features: ["Alertas inteligentes de preço e tendência", "Relatórios e dashboards analíticos", "IA para recomendações de ativos", "Indicadores gráficos avançados"] },
    { version: "2.5.0", title: "Expansão e Comunidade", icon: <Globe2 className="text-indigo-500 w-6 h-6" />, status: "Planejado", color: "border-gray-500", badgeColor: "bg-gray-100 text-gray-700 border-gray-300", badgeIcon: <NotebookPen className="w-4 h-4 text-gray-600" />, features: ["Feed de notícias cripto em tempo real", "Espaço de comunidade e fóruns", "Rankings e conquistas entre usuários", "Desafios e simulações colaborativas"] },
  ];

  return (
    <main className="relative min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 overflow-y-auto">
      <div className="relative z-10 max-w-5xl mx-auto py-12 px-6">
        <h1 className="text-3xl font-bold text-center mb-12">
          🪙 Roadmap de Evolução — <span className="text-blue-500">MyCriptoWallet</span>
        </h1>

        <div className="relative border-l border-gray-300 dark:border-gray-700 pl-6 space-y-10">
          {versions.map((v) => (
            <div key={v.version} className="relative">
              <span className={`absolute -left-[10px] top-2 w-4 h-4 rounded-full bg-white dark:bg-gray-900 border-4 ${v.color}`}></span>

              <div className={`p-6 rounded-xl bg-white/80 dark:bg-gray-800/70 backdrop-blur-md shadow-sm hover:shadow-md border-l-4 ${v.color} transition-all`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {v.icon}
                    <h2 className="text-lg font-semibold">Versão {v.version} — {v.title}</h2>
                  </div>

                  <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${v.badgeColor}`}>
                    {v.badgeIcon}
                    <span>{v.status}</span>
                  </div>
                </div>

                <ul className="ml-9 list-disc space-y-1 text-gray-700 dark:text-gray-300">
                  {v.features.map((f, i) => <li key={i}>{f}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-gray-500 dark:text-gray-400 mt-12 text-sm">
          © {new Date().getFullYear()} MyCriptoWallet — Todos os direitos reservados.
        </p>
        <p className="text-center text-gray-500 dark:text-gray-400 mt-1 text-sm">
          Desenvolvido por Gabriel Vogais
        </p>
      </div>
    </main>
  );
}
