'use client';

import { getUserInfo } from '@/services/auth/authApi';
import {
  setToken,
  setUser,
  setUserName,
  clearUser,
} from '@/store/features/AuthSlice';
import {
  setSelectCourseId,
  setSelectWorkoutId,
} from '@/store/features/CourseSlice';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { AxiosError } from 'axios';
import { Bounce, toast } from 'react-toastify';

export const useInitAuth = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userName = localStorage.getItem('userName') || '';
    const courseId = localStorage.getItem('selectCourseId') || '';
    const workoutId = localStorage.getItem('selectWorkoutId') || '';

    if (token) {
      dispatch(setToken(token));
      getUserInfo(token)
        .then((res) => {
          dispatch(setUser(res));
        })
        .catch((error) => {
          if (error instanceof AxiosError) {
            const message =
              error.response?.data?.message ||
              'Ошибка авторизации. Пожалуйста, войдите заново.';
            toast.error(message, {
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
          dispatch(clearUser());
        });
    }

    dispatch(setUserName(userName));
    dispatch(setSelectCourseId(courseId));
    dispatch(setSelectWorkoutId(workoutId));
  }, [dispatch]);
};
