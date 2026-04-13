import java.io.*;
import java.net.*;

public class Main {

    public static void main(String[] args) throws Exception {

        ServerSocket serverSocket = new ServerSocket(6000);
        System.out.println("Echo server started");

        while (true) {
            Socket clientSocket = serverSocket.accept();
            new ClientHandler(clientSocket).start();
        }
    }
}

class ClientHandler extends Thread {

    private Socket socket;

    public ClientHandler(Socket socket) {
        this.socket = socket;
    }

    public void run() {

        try {
            BufferedReader in = new BufferedReader(
                    new InputStreamReader(socket.getInputStream()));

            PrintWriter out = new PrintWriter(
                    socket.getOutputStream(), true);

            String message;

            while ((message = in.readLine()) != null) {

                System.out.println("Client: " + message);

                out.println("Echo: " + message);
            }

            socket.close();

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}