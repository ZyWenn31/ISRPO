import java.io.*;
import java.net.*;

public class Main {
    public static void main(String[] args) throws Exception {

        ServerSocket serverSocket = new ServerSocket(8082);
        System.out.println("HTTP Server started");

        while (true) {

            Socket socket = serverSocket.accept();

            BufferedWriter out =
                    new BufferedWriter(
                            new OutputStreamWriter(socket.getOutputStream()));

            String response =
                    "HTTP/1.1 200 OK\r\n" +
                            "Date: Wed, 11 Feb 2009 11:20:59 GMT\r\n" +
                            "Server: Apache\r\n" +
                            "Content-Type: text/html; charset=utf-8\r\n" +
                            "\r\n" +
                            "<!DOCTYPE html>\n" +
                            "<html>\n" +
                            "<body>\n" +
                            "<h1>My First Heading</h1>\n" +
                            "<p>My first paragraph.</p>\n" +
                            "</body>\n" +
                            "</html>";

            out.write(response);
            out.flush();

            socket.close();
        }
    }
}