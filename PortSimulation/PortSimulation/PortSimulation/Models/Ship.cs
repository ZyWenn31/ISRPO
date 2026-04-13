namespace PortSimulation.Models;

public class Ship
{
    private int _count;

    public ShipSize Size { get; }
    public ShipType Type { get; }

    public Ship(ShipSize size, ShipType type)
    {
        Size = size;
        Type = type;
        _count = 0;
    }

    public void Add(int value)
    {
        _count += value;
    }

    public bool IsNotFull()
    {
        return _count < (int)Size;
    }

    public int GetCount()
    {
        return _count;
    }
}