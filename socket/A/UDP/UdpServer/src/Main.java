import java.net.*;

public class Main {
    public static void main(String[] args) throws Exception {

        DatagramSocket socket = new DatagramSocket(4000);
        byte[] buffer = new byte[1024];

        System.out.println("UDP Server started...");

        DatagramPacket packet = new DatagramPacket(buffer, buffer.length);
        socket.receive(packet);

        String message = new String(packet.getData(), 0, packet.getLength());
        System.out.println("Received: " + message);

        socket.close();
    }
}