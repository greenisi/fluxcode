import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Suggestion {
	label: string;
	prompt: string;
}

const SUGGESTIONS: Suggestion[] = [
	{
		label: 'Startup landing page with waitlist',
		prompt: 'Create a startup landing page with a bold hero section, product screenshots, feature grid, social proof with logos, and an email waitlist signup form. Modern and conversion-focused.',
	},
	{
		label: 'Portfolio with dark theme',
		prompt: 'Create a dark-themed developer portfolio with a terminal-style hero, animated project cards, a skills radar chart, blog section, and a contact form with validation.',
	},
	{
		label: 'Online store for handmade goods',
		prompt: 'Create a warm, artisanal e-commerce site for handmade goods with a curated product grid, collection pages, cart functionality, and an about-the-maker story section.',
	},
	{
		label: 'Recipe blog with search',
		prompt: 'Create a food blog with recipe cards featuring cook time and difficulty, category filters, a full-text search bar, individual recipe pages with ingredient lists and step-by-step instructions, and a newsletter signup.',
	},
	{
		label: 'Fitness tracker dashboard',
		prompt: 'Create a fitness tracker dashboard with workout logs, progress charts for weight and reps, a weekly calendar view, goal setting with progress bars, and a stats summary section.',
	},
	{
		label: 'Event booking platform',
		prompt: 'Create an event booking platform with an event listing grid, date-based filtering, event detail pages with venue info and ticket tiers, a seat selection interface, and a booking confirmation flow.',
	},
];

interface SuggestionChipsProps {
	onSelectSuggestion: (prompt: string) => void;
}

export function SuggestionChips({ onSelectSuggestion }: SuggestionChipsProps) {
	return (
		<div className="flex flex-wrap gap-2">
			{SUGGESTIONS.map((suggestion, index) => (
				<motion.button
					key={index}
					type="button"
					initial={{ opacity: 0, scale: 0.95 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ delay: index * 0.04, duration: 0.25 }}
					onClick={() => onSelectSuggestion(suggestion.prompt)}
					className={cn(
						'group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full',
						'text-xs font-medium text-text-secondary',
						'border border-border-primary/50 hover:border-accent/40',
						'bg-bg-4/40 dark:bg-bg-2/40 hover:bg-accent/5',
						'transition-all duration-200 cursor-pointer',
					)}
				>
					<Sparkles className="w-3 h-3 text-text-tertiary group-hover:text-accent transition-colors" />
					<span className="group-hover:text-accent transition-colors">
						{suggestion.label}
					</span>
				</motion.button>
			))}
		</div>
	);
}
