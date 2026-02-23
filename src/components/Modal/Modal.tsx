import './Modal.scss';
import { Button } from '../../ui/Button/Button';
import { AnimatePresence, motion } from 'framer-motion'


type ModalProps = {
	title: string;
	children: React.ReactNode;
	isOpen: boolean;
	onClose: () => void;
}

const pageVariants = {
	initial: {
		opacity: 0,
		scale: 0,
		y: "100%",
	},
	animate: {
		opacity: 1,
		scale: 1,
		y: 0,
	},
	exit: {
		opacity: 0,
		scale: 0,
		y: "-100%",
	},
}

const pageTransition = {
	type: 'tween' as const,
	ease: 'easeInOut' as const,
	duration: 0.25,
}

const Modal = ({ title, children, isOpen, onClose }: ModalProps) => {
	const onCloseModal = () => {
		onClose()
	}
	return (
		<AnimatePresence>
			{
				isOpen && (
					<div className="modal">
						<button type="button" onClick={onCloseModal} className="modal__overlay">×</button>
						<motion.div
							variants={pageVariants}
							initial="initial"
							animate="animate"
							exit="exit"
							transition={pageTransition} className="modal__content">
							<div className="modal__header">
								<h2 className="modal__title">{title}</h2>
								<Button variant='ghost' onClick={onCloseModal} className="modal__close">×</Button>
							</div>
							<div className="modal__body">
								{children}
							</div>
						</motion.div>
					</div>
				)
			}
		</AnimatePresence >
	);
};

export { Modal };