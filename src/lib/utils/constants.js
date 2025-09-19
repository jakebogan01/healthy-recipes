import carrots from '$lib/assets/svg/carrots.svg';
import flash from '$lib/assets/svg/flash.svg';
import search from '$lib/assets/svg/search.svg';

export const HOME = '/';
export const ABOUT = '/about';
export const RECIPES = '/recipes';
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
