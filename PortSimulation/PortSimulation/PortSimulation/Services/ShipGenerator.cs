using PortSimulation.Core;
using PortSimulation.Models;

namespace PortSimulation.Services;

public class ShipGenerator
{
    private readonly Tunnel _tunnel;
    private readonly int _shipCount;
    private readonly Random _random = new Random();

    public ShipGenerator(Tunnel tunnel, int shipCount)
    {
        _tunnel = tunnel;
        _shipCount = shipCount;
    }

    public void Run()
    {
        for (int i = 0; i < _shipCount; i++)
        {
            var ship = new Ship(GetRandomSize(), GetRandomType());
            _tunnel.Add(ship);

            Thread.Sleep(1000);
        }
    }

    private ShipType GetRandomType()
    {
        var values = Enum.GetValues(typeof(ShipType));
        return (ShipType)values.GetValue(_random.Next(values.Length));
    }

    private ShipSize GetRandomSize()
    {
        var values = Enum.GetValues(typeof(ShipSize));
        return (ShipSize)values.GetValue(_random.Next(values.Length));
    }
}