import './Button.scss';
import cn from 'classnames';


export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	children: React.ReactNode;
	variant?: 'primary' | 'secondary' | 'ghost';
	className?: string;
}

export const Button = ({
	children,
	variant = 'primary',
	className = '',
	type = 'button',
	...rest
}: ButtonProps) => {
	return (
		<button
			type={type}
			className={cn('btn', `btn--${variant}`, className)}
			{...rest}
		>
			{children}
		</button>
	);
};
