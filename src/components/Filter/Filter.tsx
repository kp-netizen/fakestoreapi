import './Filter.scss';
import { useCategoryList } from '../../hooks/useCategoryList';
import { Button } from '../../ui/Button/Button';

const Filter = ({ onCategoryChange, category }: { onCategoryChange: (category: string) => void, category: string }) => {
	const { categoryList } = useCategoryList();
	return (
		<div className="filter">
			<h4 className="filter__title">Фильтры</h4>
			<div>

				<label className="filter__label">
					<span>Категория</span>
					<select
						value={category}
						onChange={(e) => onCategoryChange(e.target.value)}
						className='filter__select'
					>
						<option value="">Все</option>
						{categoryList.map((cat) => (
							<option key={cat} value={cat}>
								{cat}
							</option>
						))}

					</select>
				</label>
				<Button
					variant='primary'
					className="filter__reset"
					onClick={() => onCategoryChange('')}
				>
					Сбросить
				</Button>
			</div>
		</div>
	);
};

export { Filter };

