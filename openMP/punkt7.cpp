#include <omp.h>
#include <stdio.h>
#include <stdlib.h>

int main()
{
    int n = 500;

    double **A = new double *[n];
    double **B = new double *[n];
    double **C = new double *[n];

    for (int i = 0; i < n; i++)
    {
        A[i] = new double[n];
        B[i] = new double[n];
        C[i] = new double[n];

        for (int j = 0; j < n; j++)
        {
            A[i][j] = rand() % 10;
            B[i][j] = rand() % 10;
            C[i][j] = 0;
        }
    }
double start_time, end_time, tick;
start_time = omp_get_wtime();

#pragma omp parallel for
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            for (int k = 0; k < n; k++)
                C[i][j] += A[i][k] * B[k][j];

    printf("Done\n");
end_time = omp_get_wtime();
tick = omp_get_wtick();
printf("Время на замер времени при параллельном %lf\n", end_time-start_time);
printf("Точность таймера %lf\n", tick);

double start_time2, end_time2, tick2;
start_time2 = omp_get_wtime();


    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            for (int k = 0; k < n; k++)
                C[i][j] += A[i][k] * B[k][j];

    printf("Done\n");
end_time2 = omp_get_wtime();
tick2 = omp_get_wtick();
printf("Время на замер времени без параллельности %lf\n", end_time2-start_time2);
printf("Точность таймера %lf\n", tick2);

}