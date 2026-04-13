using PortSimulation.Models;

namespace PortSimulation.Core;

public class Tunnel
{
    private readonly List<Ship> _store = new List<Ship>();
    private const int MaxShips = 5;

    public bool Add(Ship ship)
    {
        lock (_store)
        {
            while (_store.Count >= MaxShips)
            {
                Console.WriteLine("Tunnel full, waiting...");
                Monitor.Wait(_store);
            }

            _store.Add(ship);
            Console.WriteLine($"{_store.Count} + Ship entered tunnel: {ship.Type} {ship.Size}");

            Monitor.PulseAll(_store);
            return true;
        }
    }

    public Ship Get(ShipType type)
    {
        lock (_store)
        {
            while (true)
            {
                foreach (var ship in _store)
                {
                    if (ship.Type == type)
                    {
                        _store.Remove(ship);
                        Console.WriteLine($"{_store.Count} - Ship taken: {type}");

                        Monitor.PulseAll(_store);
                        return ship;
                    }
                }

                Console.WriteLine($"No ships of type {type}, waiting...");
                Monitor.Wait(_store);
            }
        }
    }
}