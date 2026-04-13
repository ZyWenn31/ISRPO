import java.io.*;
import java.net.*;

public class Main {

    public static void main(String[] args) throws Exception {

        Socket socket = new Socket("172.20.10.10", 6000);

        BufferedReader keyboard =
                new BufferedReader(new InputStreamReader(System.in));

        PrintWriter out =
                new PrintWriter(socket.getOutputStream(), true);

        BufferedReader in =
                new BufferedReader(new InputStreamReader(socket.getInputStream()));

        String message;

        while ((message = keyboard.readLine()) != null) {

            out.println(message);

            String response = in.readLine();

            System.out.println("Server: " + response);
        }
    }
}