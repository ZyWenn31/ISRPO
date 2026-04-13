#include <omp.h>
#include <stdio.h>

int main()
{
    long N = 100000000;
    double step = 1.0 / N;
    double pi = 0.0;

double start_time, end_time, tick;
start_time = omp_get_wtime();


#pragma omp parallel for reduction(+ : pi)
    for (long i = 0; i < N; i++)
    {
        double x = (i + 0.5) * step;
        pi += 4.0 / (1.0 + x * x);
    }

    pi *= step;

    printf("Pi = %.15f\n", pi);

    end_time = omp_get_wtime();
tick = omp_get_wtick();
printf("Время на замер времени при параллельном %lf\n", end_time-start_time);
printf("Точность таймера %lf\n", tick);

double start_time2, end_time2, tick2;
start_time2 = omp_get_wtime();
for (long i = 0; i < N; i++)
    {
        double x = (i + 0.5) * step;
        pi += 4.0 / (1.0 + x * x);
    }

    pi *= step;

    printf("Pi = %.15f\n", pi);

end_time2 = omp_get_wtime();
tick2 = omp_get_wtick();
printf("Время на замер времени без параллельности %lf\n", end_time2-start_time2);
printf("Точность таймера %lf\n", tick2);
}