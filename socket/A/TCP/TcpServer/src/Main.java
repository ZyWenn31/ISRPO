import java.io.*;
import java.net.*;

public class Main {
    public static void main(String[] args) throws Exception {
        ServerSocket serverSocket = new ServerSocket(5001);
        System.out.println("TCP Server started...");

        Socket socket = serverSocket.accept();
        System.out.println("Client connected");

        BufferedReader in = new BufferedReader(
                new InputStreamReader(socket.getInputStream()));

        String message = in.readLine();
        System.out.println("Received: " + message);

        socket.close();
        serverSocket.close();
    }
}