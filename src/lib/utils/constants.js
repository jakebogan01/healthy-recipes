import carrots from '$lib/assets/svg/carrots.svg';
import flash from '$lib/assets/svg/flash.svg';
import search from '$lib/assets/svg/search.svg';

export const HOME = '/';
export const ABOUT = '/about';
export const RECIPES = '/recipes';
export const SIGNIN = '/sign-in';
export const SIGNUP = '/sign-up';
export const DASHBOARD = '/dashboard';
export const navItems = [
	{ label: 'Home', href: HOME },
	{ label: 'About', href: ABOUT },
	{ label: 'Recipes', href: RECIPES }
];
export const benefitItems = [
	{ title: 'Whole-food recipes', icon: carrots, copy: 'Each dish uses everyday, unprocessed ingredients.' },
	{ title: 'Minimum fuss', icon: flash, copy: 'All recipes are designed to make eating healthy quick and easy.' },
	{ title: 'Search in seconds', icon: search, copy: 'Filter by name or ingredient and jump straight to the recipe you need.' }
];
export const faqItems = {
	batch1: [
		{
			title: 'Cut through the noise.',
			copy: 'The internet is bursting with recipes, yet most busy cooks still default to take-away or packaged foods. We curate a tight collection of fool-proof dishes so you can skip the scrolling and start cooking.'
		},
		{
			title: 'Empower home kitchens.',
			copy: 'When you control what goes into your meals, you control how you feel. Every recipe is built around unrefined ingredients and ready in about half an hour of active prep.'
		},
		{ title: 'Make healthy look good.', copy: 'High-resolution imagery shows you exactly what success looks like—because we eat with our eyes first, and confidence matters.' }
	],
	batch2: [
		{ title: 'Whole ingredients first.', copy: 'Fresh produce, grains, legumes, herbs, and quality fats form the backbone of every recipe.' },
		{ title: 'Flavor without compromise.', copy: 'Spices, citrus, and natural sweetness replace excess salt, sugar, and additives.' },
		{ title: 'Respect for time.', copy: 'Weeknight meals should slot into real schedules; weekend cooking can be leisurely but never wasteful.' },
		{ title: 'Sustainable choices.', copy: 'Short ingredient lists cut down on food waste and carbon footprint, while plant-forward dishes keep things planet-friendly.' }
	]
};
