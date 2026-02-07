import { motion } from 'framer-motion';
import { Zap, Eye, Rocket, Github } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface Feature {
	icon: LucideIcon;
	title: string;
	description: string;
}

const FEATURES: Feature[] = [
	{
		icon: Zap,
		title: 'AI-Powered',
		description: 'Describe your website in plain English and watch it come to life',
	},
	{
		icon: Eye,
		title: 'Live Preview',
		description: 'See changes in real-time as your website is generated',
	},
	{
		icon: Rocket,
		title: 'Deploy Instantly',
		description: 'One-click deployment to a live URL on Cloudflare',
	},
	{
		icon: Github,
		title: 'Export to GitHub',
		description: 'Push your generated code to a GitHub repository',
	},
];

export function FeatureHighlights() {
	return (
		<div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
			{FEATURES.map((feature, index) => (
				<motion.div
					key={index}
					initial={{ opacity: 0, y: 8 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.3 + index * 0.08, duration: 0.3 }}
					className={cn(
						'flex flex-col items-center text-center gap-2 p-4 rounded-xl',
						'border border-transparent',
					)}
				>
					<div className="flex items-center justify-center w-10 h-10 rounded-full bg-accent/10">
						<feature.icon className="w-5 h-5 text-accent" />
					</div>
					<div>
						<h3 className="text-sm font-medium text-text-primary">
							{feature.title}
						</h3>
						<p className="text-xs text-text-tertiary mt-0.5 leading-relaxed">
							{feature.description}
						</p>
					</div>
				</motion.div>
			))}
		</div>
	);
}
