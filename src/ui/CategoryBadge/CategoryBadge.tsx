import './CategoryBadge.scss';
import cn from 'classnames';

const CATEGORY_COLORS = [
	{ color: '#6366f1', bg: 'rgba(99, 102, 241, 0.15)', borderColor: '#6366f1' },
	{ color: '#ec4899', bg: 'rgba(236, 72, 153, 0.15)', borderColor: '#ec4899' },
	{ color: '#10b981', bg: 'rgba(16, 185, 129, 0.15)', borderColor: '#10b981' },
	{ color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.15)', borderColor: '#f59e0b' },
	{ color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.15)', borderColor: '#8b5cf6' },
	{ color: '#06b6d4', bg: 'rgba(6, 182, 212, 0.15)', borderColor: '#06b6d4' },
	{ color: '#ef4444', bg: 'rgba(239, 68, 68, 0.15)', borderColor: '#ef4444' },
	{ color: '#84cc16', bg: 'rgba(132, 204, 22, 0.15)', borderColor: '#84cc16' },
];

const getCategoryStyle = (category: string) => {
	const hash = category.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
	const { color, bg } = CATEGORY_COLORS[Math.abs(hash) % CATEGORY_COLORS.length];
	return { color, backgroundColor: bg };
};

export const CategoryBadge = ({ category, className = '' }: { category: string, className?: string }) => {
	return <span className={cn('category-badge', className)} style={getCategoryStyle(category)}>{category}</span>;
};
