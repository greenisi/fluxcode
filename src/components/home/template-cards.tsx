import { motion } from 'framer-motion';
import {
	Globe,
	Briefcase,
	BookOpen,
	ShoppingBag,
	LayoutDashboard,
	UtensilsCrossed,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface WebsiteTemplate {
	id: string;
	title: string;
	description: string;
	icon: LucideIcon;
	prompt: string;
	gradient: string;
	iconColor: string;
}

const WEBSITE_TEMPLATES: WebsiteTemplate[] = [
	{
		id: 'landing',
		title: 'Landing Page',
		description: 'High-converting startup landing page with hero, features, and CTA',
		icon: Globe,
		prompt: 'Create a modern startup landing page with a hero section, feature highlights, testimonials, pricing table, and email signup CTA. Use a clean, professional design with smooth scroll animations.',
		gradient: 'from-orange-500/10 to-red-500/10 dark:from-orange-500/5 dark:to-red-500/5',
		iconColor: 'text-orange-500',
	},
	{
		id: 'portfolio',
		title: 'Portfolio',
		description: 'Creative portfolio to showcase your work and skills',
		icon: Briefcase,
		prompt: 'Create a creative developer portfolio website with an about section, project gallery with filtering, skills section with progress indicators, a contact form, and a dark/light theme toggle. Make it visually striking with subtle animations.',
		gradient: 'from-violet-500/10 to-purple-500/10 dark:from-violet-500/5 dark:to-purple-500/5',
		iconColor: 'text-violet-500',
	},
	{
		id: 'blog',
		title: 'Blog',
		description: 'Content-focused blog with categories and reading experience',
		icon: BookOpen,
		prompt: 'Create a minimal, elegant blog website with a homepage listing posts, category filtering, search functionality, individual post pages with rich typography, and an author bio section. Focus on readability and clean design.',
		gradient: 'from-emerald-500/10 to-teal-500/10 dark:from-emerald-500/5 dark:to-teal-500/5',
		iconColor: 'text-emerald-500',
	},
	{
		id: 'ecommerce',
		title: 'E-Commerce',
		description: 'Online store with product catalog and shopping cart',
		icon: ShoppingBag,
		prompt: 'Create an e-commerce storefront with a product grid, category sidebar, product detail pages, a shopping cart with quantity controls, and a checkout form. Include a search bar and featured products section.',
		gradient: 'from-blue-500/10 to-cyan-500/10 dark:from-blue-500/5 dark:to-cyan-500/5',
		iconColor: 'text-blue-500',
	},
	{
		id: 'dashboard',
		title: 'Dashboard',
		description: 'Analytics dashboard with charts, stats, and data tables',
		icon: LayoutDashboard,
		prompt: 'Create a SaaS analytics dashboard with a sidebar navigation, KPI stat cards, line/bar charts for metrics, a data table with sorting and pagination, and a header with user profile dropdown. Use a professional, data-rich design.',
		gradient: 'from-amber-500/10 to-yellow-500/10 dark:from-amber-500/5 dark:to-yellow-500/5',
		iconColor: 'text-amber-500',
	},
	{
		id: 'restaurant',
		title: 'Restaurant',
		description: 'Restaurant site with menu, gallery, and reservation form',
		icon: UtensilsCrossed,
		prompt: 'Create a restaurant website with a hero image, food menu organized by categories with prices, a photo gallery, an online reservation form with date/time picker, location map section, and customer reviews. Use warm, inviting colors.',
		gradient: 'from-rose-500/10 to-pink-500/10 dark:from-rose-500/5 dark:to-pink-500/5',
		iconColor: 'text-rose-500',
	},
];

interface TemplateCardsProps {
	onSelectTemplate: (prompt: string) => void;
}

export function TemplateCards({ onSelectTemplate }: TemplateCardsProps) {
	return (
		<div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
			{WEBSITE_TEMPLATES.map((template, index) => (
				<motion.button
					key={template.id}
					type="button"
					initial={{ opacity: 0, y: 12 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: index * 0.05, duration: 0.3 }}
					onClick={() => onSelectTemplate(template.prompt)}
					className={cn(
						'group relative flex flex-col items-start gap-2 p-4 rounded-xl',
						'border border-border-primary/60 hover:border-accent/40',
						'bg-bg-4/50 dark:bg-bg-2/50 hover:bg-bg-4 dark:hover:bg-bg-2',
						'transition-all duration-200 text-left cursor-pointer',
						'hover:shadow-md',
					)}
				>
					<div
						className={cn(
							'flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br',
							template.gradient,
						)}
					>
						<template.icon
							className={cn('w-4.5 h-4.5', template.iconColor)}
						/>
					</div>
					<div>
						<h3 className="text-sm font-medium text-text-primary group-hover:text-accent transition-colors">
							{template.title}
						</h3>
						<p className="text-xs text-text-tertiary mt-0.5 line-clamp-2 leading-relaxed">
							{template.description}
						</p>
					</div>
				</motion.button>
			))}
		</div>
	);
}
