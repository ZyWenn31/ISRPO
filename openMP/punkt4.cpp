#include <omp.h>
#include <stdio.h>

int main()
{
#pragma omp parallel
    {
        int rank = omp_get_thread_num();
        printf("I am %d thread.\n", rank);
    }
}