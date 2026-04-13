#include <omp.h>
#include <stdio.h>

int main()
{
    int k = 8;

#pragma omp parallel num_threads(k)
    {
        int id = omp_get_thread_num();
        int total = omp_get_num_threads();

        if (id % 2 == 0)
            printf("I am %d thread from %d threads!\n", id, total);
    }
}