import java.net.*;

public class Main {
    public static void main(String[] args) throws Exception {

        DatagramSocket socket = new DatagramSocket();

        String message = "Hello from UDP client!";
        byte[] buffer = message.getBytes();

        InetAddress address = InetAddress.getByName("172.20.10.10");

        DatagramPacket packet =
                new DatagramPacket(buffer, buffer.length, address, 4000);

        socket.send(packet);

        socket.close();
    }
}