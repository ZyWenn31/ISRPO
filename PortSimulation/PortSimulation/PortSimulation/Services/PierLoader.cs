using PortSimulation.Core;
using PortSimulation.Models;

namespace PortSimulation.Services;

public class PierLoader
{
    private readonly Tunnel _tunnel;
    private readonly ShipType _type;

    public PierLoader(Tunnel tunnel, ShipType type)
    {
        _tunnel = tunnel;
        _type = type;
    }

    public void Run()
    {
        while (true)
        {
            Thread.Sleep(500);

            Ship ship = _tunnel.Get(_type);

            while (ship.IsNotFull())
            {
                Thread.Sleep(1000);
                ship.Add(10);

                Console.WriteLine($"{ship.GetCount()} loaded ({_type})");
            }

            Console.WriteLine($"Ship fully loaded: {_type}");
        }
    }
}