import java.io.*;
import java.net.*;

public class Main {
    public static void main(String[] args) throws Exception {

        Socket socket = new Socket("172.20.10.10", 5001);

        PrintWriter out = new PrintWriter(
                socket.getOutputStream(), true);

        out.println("Hello from TCP client!");

        socket.close();
    }
}