package com.example.hospital_management_system;

import java.sql.*;

public class Connect {
    public Connection con;

    public Connection getConnection() throws NullPointerException {
        final String url = "jdbc:mysql://localhost:3306/hospital",
        Username = "root",
        Password = "password";

        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
            con = (Connection) DriverManager.getConnection(url, Username, Password);
            
        } catch (Exception e){
            System.out.println("ERROR: " + e);
            System.out.println("Database is not connected!");
        }
        return con;
    }
    
}
