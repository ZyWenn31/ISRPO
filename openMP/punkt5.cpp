#include <omp.h>
#include <stdio.h>

int main()
{
    int N = 1000;
    int sum = 0;

#pragma omp parallel num_threads(2) reduction(+ : sum)
    {
        int id = omp_get_thread_num();

        if (id == 0)
        {
            for (int i = 1; i <= N / 2; i++)
                sum += i;
        }
        else
        {
            for (int i = N / 2 + 1; i <= N; i++)
                sum += i;
        }
    }

    printf("Sum = %d\n", sum);
}