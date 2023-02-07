package com.example.hospital_management_system;

import java.sql.*;

public class Person {
    public static String username;
    protected String password;

    Person(String username, String password){
        Person.username = username;
        this.password = password;
    }

    Person(){}

    public Person(String financeUsername) {
    }

    protected String Name;

    protected String phonenum;

    public boolean verifyLogin(String string){
        Connect db = new Connect();
        Connection con = db.getConnection(); 
        try {
            Statement stmt = con.createStatement();
            ResultSet queryResult = stmt.executeQuery(string);

            while(queryResult.next()){
                if(queryResult.getInt( 1) == 1){
                    // System.out.println("success");
                    return true;
                }
                else {
                    // System.out.println("failure");
                    return false;
                }
            }


        } catch (Exception e){
            e.printStackTrace();
            e.getCause();
        }

        return false;
    };
    
}
