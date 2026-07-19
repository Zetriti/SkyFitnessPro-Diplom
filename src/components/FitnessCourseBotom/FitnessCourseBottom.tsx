import Image from 'next/image';
import styles from './fitnessCourseBottom.module.css';
import { useAppSelector } from '@/store/store';
import { useDispatch } from 'react-redux';
import {
  setIdSelectedCourses,
  setSelectedCourses,
  setVisibleAuthModal,
} from '@/store/features/CourseSlice';
import { addUserCourse } from '@/services/courses/coursesApi';
import { getUserInfo } from '@/services/auth/authApi';
import { setUser } from '@/store/features/AuthSlice';
import { fetchSelectedCourses } from '@/utils/fetchSelectedCourses';
import { AxiosError } from 'axios';
import { Bounce, toast } from 'react-toastify';

export default function FitnessCourseBottom() {
  const dispatch = useDispatch();

  const { allCourses, selectCourseId } = useAppSelector(
    (state) => state.courses,
  );
  const { token } = useAppSelector((state) => state.auth);

  const hadleAuthModal = () => {
    dispatch(setVisibleAuthModal(true));
  };

  const hadleAddCourse = (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) => {
    e.stopPropagation();
    addUserCourse(token, selectCourseId)
      .then((res) => {
        return getUserInfo(token);
      })
      .then((response) => {
        dispatch(setUser(response));
        dispatch(setIdSelectedCourses(response.selectedCourses));
        dispatch(
          setSelectedCourses(
            fetchSelectedCourses(allCourses, response.selectedCourses),
          ),
        );
      })
      .catch((error) => {
        if (error instanceof AxiosError) {
          if (error.response) {
            toast.error(error.response.data.message, {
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
          } else if (error.request) {
            toast.error('Отсутствует интернет. Попробуйте позже', {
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
          } else {
            toast.error('Неизвестная ошибка', {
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
        }
      });
  };

  return (
    <div className={styles.fitnessCourseBottom}>
      <div className={styles.fitnessCourse__adding}>
        <div className={styles.adding__container}>
          <h3 className={styles.adding__title}>
            Начните путь <br /> к новому телу
          </h3>
          <ul className={styles.adding__advantages}>
            <li className={styles.advantage}>
              <p className={styles.advantage__text}>
                проработка всех групп мышц
              </p>
            </li>
            <li className={styles.advantage}>
              <p className={styles.advantage__text}>тренировка суставов</p>
            </li>
            <li className={styles.advantage}>
              <p className={styles.advantage__text}>
                улучшение циркуляции крови
              </p>
            </li>
            <li className={styles.advantage}>
              <p className={styles.advantage__text}>
                упражнения заряжают бодростью
              </p>
            </li>
            <li className={styles.advantage}>
              <p className={styles.advantage__text}>
                помогают противостоять стрессам
              </p>
            </li>
          </ul>
          <button
            className={styles.adding__button}
            onClick={token ? hadleAddCourse : hadleAuthModal}
          >
            {token ? 'Добавить курс' : 'Войдите, чтобы добавить курс'}
          </button>
        </div>
      </div>
      <Image
        width={515}
        height={568}
        src="/img/runner.png"
        alt="runner"
        className={styles.image_runner}
        priority
      />
      <Image
        width={54}
        height={46}
        src="/icon/vector_black.svg"
        alt="vector_black"
        className={styles.image_vectorBlack}
      />
      <div className={styles.container_vectorGreen}>
        <Image
          width={738}
          height={526}
          src="/icon/vector_green.svg"
          alt="vector_green"
          className={styles.image_vectorGreen}
        />
        <Image
          width={475}
          height={370}
          src="/icon/vector_green.svg"
          alt="vector_green"
          className={styles.image_vectorGreen__mobile}
        />
      </div>
    </div>
  );
}
