using System;
using System.Threading.Tasks;
using PortSimulation.Core;
using PortSimulation.Models;
using PortSimulation.Services;

namespace PortSimulation
{
    class Program
    {
        static void Main()
        {
            Console.WriteLine($"Cores: {Environment.ProcessorCount}");

            Tunnel tunnel = new Tunnel();

            var generator = new ShipGenerator(tunnel, 20);

            var pier1 = new PierLoader(tunnel, ShipType.Bread);
            var pier2 = new PierLoader(tunnel, ShipType.Banana);
            var pier3 = new PierLoader(tunnel, ShipType.Clothes);

            Task.Run(() => generator.Run());

            Task.Run(() => pier1.Run());
            Task.Run(() => pier2.Run());
            Task.Run(() => pier3.Run());

            Console.ReadLine();
        }
    }
}