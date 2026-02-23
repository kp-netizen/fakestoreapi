import './Loader.scss';
import cn from 'classnames';

const Loader = ({ className = '' }: { className?: string }) => {
	return (
		<div className={cn('loader', className)} aria-label="Загрузка">
			<div className="loader__spinner" />
		</div>
	);
};

export { Loader };
