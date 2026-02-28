import { motion } from "framer-motion";
import { 
  Instagram, 
  Twitter, 
  MessageCircle, 
  Play, 
  Heart, 
  Star, 
  CheckCircle2, 
  Lock,
  ExternalLink,
  ShieldCheck,
  CreditCard
} from "lucide-react";

const PLANS = [
  {
    id: 1,
    title: "30 DIAS",
    price: "R$ 9,90",
    description: "Acesso completo por 1 mês",
    features: ["Vídeos exclusivos", "Fotos sem censura", "Chat VIP"],
    popular: true,
    link: "https://pay.risepay.com.br/Pay/5ed4ccc92a1f4e8e9aecab93cb07685d"
  },
  {
    id: 2,
    title: "3 MESES",
    price: "R$ 14,90",
    description: "Economia garantida",
    features: ["Tudo do mensal", "Prioridade no chat", "Desconto de 50%"],
    popular: false,
    link: "https://pay.risepay.com.br/Pay/a3476d093c5d45a09c188e2b758270ff"
  },
  {
    id: 3,
    title: "1 ANO",
    price: "R$ 29,90",
    description: "Melhor oferta",
    features: ["Acesso vitalício (1 ano)", "Conteúdo ultra raro", "Suporte 24h"],
    popular: false,
    link: "https://pay.risepay.com.br/Pay/e5c0236d2d8c447bb658a5da5143259e"
  }
];

export default function App() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-rose-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-pink-900/20 blur-[120px] rounded-full" />
      </div>

      <main className="relative z-10 max-w-2xl mx-auto px-6 py-12 flex flex-col items-center text-center">
        
        {/* Profile Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="relative mb-6">
            <div className="w-32 h-32 rounded-full border-4 border-rose-600 p-1 mx-auto overflow-hidden">
              <img 
                src="https://picsum.photos/seed/duda-profile/400/400" 
                alt="Eduarda Oficial" 
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute bottom-1 right-1/2 translate-x-1/2 bg-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Online
            </div>
          </div>

          <h1 className="text-4xl font-serif font-bold mb-2 tracking-tight">
            Eduarda Oficial <span className="text-rose-500">💋</span>
          </h1>
          <p className="text-white/60 text-sm mb-6 flex items-center justify-center gap-1">
            <Instagram size={14} /> @eduardaoficial1_
          </p>
          
          <div className="glass-card p-6 text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 opacity-10">
              <Heart size={48} className="text-rose-500 fill-current" />
            </div>
            <p className="text-white/80 text-sm leading-relaxed italic">
              "Oi, meu amor! 🔥 Sou a Duda, e hoje vou revelar um lado meu que vai te deixar sem fôlego… vídeos exclusivos, momentos íntimos onde me entrego de corpo e alma. 😏 Cada centímetro do meu corpo é pura tentação e minhas fotos são um convite exclusivo para você explorar seus desejos mais secretos!"
            </p>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="w-full mb-12"
        >
          <a 
            href={PLANS[0].link}
            className="btn-primary w-full flex items-center justify-center gap-3 group"
          >
            <Play size={20} className="fill-current group-hover:scale-110 transition-transform" />
            VEJA TUDO POR APENAS R$ 9,90
          </a>
          <p className="text-white/40 text-[10px] mt-3 uppercase tracking-[0.2em] font-medium">
            Acesso imediato após o pagamento
          </p>
        </motion.div>

        {/* Plans Section */}
        <div className="w-full space-y-4 mb-12">
          <h2 className="text-xl font-serif font-semibold text-left mb-6 flex items-center gap-2">
            <Star className="text-yellow-500 fill-current" size={20} /> Assinaturas VIP
          </h2>
          
          {PLANS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + (idx * 0.1), duration: 0.5 }}
              className={`glass-card p-6 text-left relative overflow-hidden group hover:bg-white/10 transition-colors cursor-pointer ${plan.popular ? 'border-rose-600/50' : ''}`}
              onClick={() => window.open(plan.link, '_blank')}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-rose-600 text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                  Mais Popular 🔥
                </div>
              )}
              
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold tracking-tight">{plan.title}</h3>
                  <p className="text-white/50 text-xs">{plan.description}</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-rose-500">{plan.price}</span>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-2 text-sm text-white/70">
                    <CheckCircle2 size={14} className="text-rose-500" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between text-xs font-medium text-white/40 group-hover:text-white/80 transition-colors">
                <span className="flex items-center gap-1">
                  <Lock size={12} /> Pagamento Seguro
                </span>
                <span className="flex items-center gap-1">
                  Assinar Agora <ExternalLink size={12} />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-3 gap-4 w-full mb-12">
          <div className="flex flex-col items-center gap-2 opacity-50">
            <ShieldCheck size={24} />
            <span className="text-[10px] uppercase tracking-wider">Sigilo Total</span>
          </div>
          <div className="flex flex-col items-center gap-2 opacity-50">
            <CreditCard size={24} />
            <span className="text-[10px] uppercase tracking-wider">Pix ou Cartão</span>
          </div>
          <div className="flex flex-col items-center gap-2 opacity-50">
            <MessageCircle size={24} />
            <span className="text-[10px] uppercase tracking-wider">Suporte VIP</span>
          </div>
        </div>

        {/* Footer */}
        <footer className="w-full pt-12 border-t border-white/5 space-y-6">
          <div className="flex flex-center justify-center gap-6">
            <a href="#" className="text-white/40 hover:text-white transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-white/40 hover:text-white transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-white/40 hover:text-white transition-colors"><MessageCircle size={20} /></a>
          </div>
          
          <div className="flex flex-col items-center gap-2 text-[10px] text-white/30 uppercase tracking-widest font-medium">
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors underline underline-offset-4">Termos de Uso</a>
              <a href="#" className="hover:text-white transition-colors underline underline-offset-4">Privacidade</a>
            </div>
            <p>© 2024 Eduarda Oficial. Todos os direitos reservados.</p>
          </div>
        </footer>

      </main>
    </div>
  );
}
