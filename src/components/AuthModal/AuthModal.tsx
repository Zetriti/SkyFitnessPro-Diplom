'use client';

import Image from 'next/image';
import styles from './authModal.module.css';
import Link from 'next/link';
import classnames from 'classnames';
import { useDispatch } from 'react-redux';
import { setVisibleAuthModal } from '@/store/features/CourseSlice';
import { useState } from 'react';
import { getUserInfo, signIn, signUp } from '@/services/auth/authApi';
import { AxiosError } from 'axios';
import { setToken, setUser, setUserName } from '@/store/features/AuthSlice';
import { getUserNameByEmail } from '@/utils/croppingLines';
import { Bounce, toast } from 'react-toastify';

export default function AuthModal() {
  const dispatch = useDispatch();
  const [isSignIn, setIsSignIn] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');

  const hadleCloseAuthModal = () => {
    dispatch(setVisibleAuthModal(false));
  };

  const changeAuthModal = () => {
    setIsSignIn(!isSignIn);
  };

  const onChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const onChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const onChangeRepeatPassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRepeatPassword(e.target.value);
  };

  const onSubmitSignIn = (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) => {
    e.preventDefault();
    setError('');

    if (!email.trim() && !password.trim()) {
      return setError('Необходимо заполнить все поля.');
    } else if (!email.trim()) {
      return setError('Введите адрес эл.почты.');
    } else if (!password.trim()) {
      return setError('Введите пароль');
    }

    setIsLoading(true);

    signIn({ email, password })
      .then((res) => {
        dispatch(setToken(res.token));
        dispatch(setVisibleAuthModal(false));
        return getUserInfo(res.token);
      })
      .then((response) => {
        dispatch(setUser(response));
        dispatch(setUserName(getUserNameByEmail(response.email)));
        toast.info('Авторизация прошла успешно!', {
          position: 'top-right',
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: 'light',
          transition: Bounce,
        });
      })
      .catch((error) => {
        setIsLoading(false);
        if (error instanceof AxiosError) {
          let errorMessage = 'Неизвестная ошибка';
          if (error.response) {
            if (typeof error.response.data === 'string') {
              errorMessage = error.response.data;
            } else if (
              error.response.data &&
              typeof error.response.data === 'object' &&
              'message' in error.response.data
            ) {
              errorMessage = error.response.data.message;
            } else {
              errorMessage = 'Ошибка сервера';
            }
          } else if (error.request) {
            errorMessage = 'Что-то с интернетом';
          }
          setError(errorMessage);
          toast.error(errorMessage, {
            position: 'top-right',
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: 'light',
            transition: Bounce,
          });
        }
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const onSubmitSignUp = (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) => {
    e.preventDefault();

    setError('');

    if (!email.trim() || !password.trim() || !repeatPassword.trim()) {
      return setError('Необходимо заполнить все поля.');
    }

    if (password.trim() !== repeatPassword.trim()) {
      return setError('Пароли не совпадают.');
    }

    setIsLoading(true);

    signUp({ email, password })
      .then((res) => {
        setIsSignIn(false);
        toast.success('Регистрация прошла успешно!', {
          position: 'top-right',
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: 'light',
          transition: Bounce,
        });
      })
      .catch((error) => {
        setIsLoading(false);
        if (error instanceof AxiosError) {
          let errorMessage = 'Неизвестная ошибка';
          if (error.response) {
            if (typeof error.response.data === 'string') {
              errorMessage = error.response.data;
            } else if (
              error.response.data &&
              typeof error.response.data === 'object' &&
              'message' in error.response.data
            ) {
              errorMessage = error.response.data.message;
            } else {
              errorMessage = 'Ошибка сервера';
            }
          } else if (error.request) {
            errorMessage = 'Что-то с интернетом';
          }
          setError(errorMessage);
          toast.error(errorMessage, {
            position: 'top-right',
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: 'light',
            transition: Bounce,
          });
        }
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <div className={styles.authModal} onClick={hadleCloseAuthModal}>
      <div
        className={styles.authModalContainer}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.authModal__logo}>
          <Link
            className={styles.logo__link}
            href="/courses/main"
            onClick={hadleCloseAuthModal}
          >
            <Image
              width={220}
              height={35}
              className={styles.logo__image}
              src="/img/logo.png"
              alt={'logo'}
            />
          </Link>
        </div>
        <div className={styles.authModal__inputs}>
          <input
            className={classnames(styles.authModal__input, styles.login)}
            type="text"
            name="login"
            placeholder={isSignIn ? 'Эл. почта' : 'Логин'}
            onChange={onChangeEmail}
          />
          <input
            className={classnames(styles.authModal__input, styles.password)}
            type={isSignIn ? 'text' : 'password'}
            name="password"
            placeholder="Пароль"
            onChange={onChangePassword}
          />
          {isSignIn ? (
            <input
              className={classnames(styles.authModal__input, styles.password)}
              type="text"
              name="password"
              placeholder="Повторите пароль"
              onChange={onChangeRepeatPassword}
            />
          ) : (
            <></>
          )}
        </div>
        <div className={styles.errorContainer}>{error}</div>
        <div className={styles.authModal__buttons}>
          <button
            className={styles.authModal__btnSignin}
            disabled={isLoading}
            onClick={isSignIn ? onSubmitSignUp : onSubmitSignIn}
          >
            {isSignIn ? 'Зарегистрироваться' : 'Войти'}
          </button>
          <button
            className={styles.authModal__btnSignup}
            onClick={changeAuthModal}
            disabled={isLoading}
          >
            {isSignIn ? 'Войти' : 'Зарегистрироваться'}
          </button>
        </div>
      </div>
    </div>
  );
}
