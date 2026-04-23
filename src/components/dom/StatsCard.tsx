import { motion } from 'framer-motion'

interface StatsCardProps {
    stats: { base_stat: number; stat: { name: string } }[]
    color: string
}

export const StatsCard = ({ stats, color }: StatsCardProps) => {
    return (
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-4 rounded-xl w-full text-white relative overflow-hidden group">
            {/* Decorative Glow */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-neon-cyan/10 rounded-full blur-[40px] pointer-events-none group-hover:bg-neon-cyan/20 transition-colors duration-500" />

            <h3 className="text-sm font-mono font-bold mb-3 border-b border-white/10 pb-2 flex items-center gap-2 text-white/80">
                <span className="w-1.5 h-1.5 bg-neon-cyan rounded-full animate-pulse" />
                BASE_STATS
            </h3>

            <div className="space-y-2">
                {stats.map((s) => (
                    <div key={s.stat.name} className="flex items-center gap-3 text-xs group/stat">
                        <span className="w-20 capitalize opacity-50 font-mono tracking-wider group-hover/stat:opacity-100 group-hover/stat:text-neon-cyan transition-all">
                            {s.stat.name.replace('-', ' ')}
                        </span>
                        <span className="w-6 font-bold text-right font-mono text-white/90">{s.base_stat}</span>
                        <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden relative">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${(s.base_stat / 255) * 100}%` }}
                                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                                className="h-full rounded-full relative"
                                style={{ backgroundColor: color || '#00f3ff' }}
                            >
                                <div className="absolute right-0 top-0 bottom-0 w-0.5 bg-white/50 shadow-[0_0_5px_white]" />
                            </motion.div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
