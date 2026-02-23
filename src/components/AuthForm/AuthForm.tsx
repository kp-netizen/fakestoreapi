import { Formik, Form, Field, ErrorMessage } from 'formik';
import { Button } from '../../ui/Button/Button';
import './AuthForm.scss';

import type { LoginCredentials } from '../../types/Auth';

type AuthFormProps = {
	onSubmit: (values: LoginCredentials) => void | Promise<void>;
	isSubmitting?: boolean;
	errorMessage?: string | null;
};

/** Список логинов и паролей для входа (демо) */
const DEMO_CREDENTIALS = [
	{ username: 'johnd', password: 'm38rmF$' },
	{ username: 'mor_2314', password: '83r5^_' },
];

const initialValues: LoginCredentials = {
	username: '',
	password: '',
};

const validate = (values: LoginCredentials): Partial<Record<keyof LoginCredentials, string>> => {
	const errors: Partial<Record<keyof LoginCredentials, string>> = {};
	if (!values.username.trim()) {
		errors.username = 'Введите логин';
	}
	if (!values.password) {
		errors.password = 'Введите пароль';
	} else if (values.password.length < 2) {
		errors.password = 'Пароль должен быть не менее 2 символов';
	}
	return errors;
};



const AuthForm = ({ onSubmit, isSubmitting = false, errorMessage }: AuthFormProps) => {
	return (
		<Formik
			initialValues={initialValues}
			validate={validate}
			onSubmit={async (values, helpers) => {
				await onSubmit(values);
				helpers.setSubmitting(false);
			}}
			validateOnBlur
			validateOnChange
		>
			{({ isSubmitting: formikSubmitting, setFieldValue }) => {
				const submitting = isSubmitting || formikSubmitting;
				return (
					<Form className="auth-form" noValidate>
						<div className="auth-form__demo">
							<span className="auth-form__demo-title">Аккаунты для тестирования: </span>
							<ul className="auth-form__demo-list">
								{DEMO_CREDENTIALS.map(({ username, password }) => (
									<li key={username} className="auth-form__demo-item">
										<button
											type="button"
											className="auth-form__demo-btn"
											onClick={() => {
												setFieldValue('username', username);
												setFieldValue('password', password);
											}}
											disabled={submitting}
										>
											login: {username} / password: {password}
										</button>
									</li>
								))}
							</ul>
						</div>
						<div className="auth-form__field">
							<label className="auth-form__label" htmlFor="auth-login">
								Логин
							</label>
							<Field
								id="auth-login"
								name="username"
								type="text"
								className="auth-form__input"
								placeholder="Введите логин"
								autoComplete="username"
								disabled={submitting}
							/>
							<ErrorMessage name="username" component="span" className="auth-form__error" />
						</div>
						<div className="auth-form__field">
							<label className="auth-form__label" htmlFor="auth-password">
								Пароль
							</label>
							<Field
								id="auth-password"
								name="password"
								type="password"

								className="auth-form__input"
								placeholder="Введите пароль"
								autoComplete="current-password"
								disabled={submitting}
							/>
							<ErrorMessage name="password" component="span" className="auth-form__error" />
						</div>
						{errorMessage && <div className="auth-form__error">{errorMessage}</div>}
						<Button
							type="submit"
							variant="primary"
							className="auth-form__submit"
							disabled={submitting}
						>
							{submitting ? 'Вход...' : 'Войти'}
						</Button>
					</Form>
				);
			}}
		</Formik>
	);
};

export { AuthForm };
