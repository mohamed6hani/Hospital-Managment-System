package com.example.hospital_management_system;

import java.sql.*;

public class Nurse extends Person{

    public Nurse(String username, String password) {
        super(username, password);
    }
    Nurse(){}
    private final String nurselogin =  "SELECT count(1) FROM Nurse WHERE nurseUsername = '"
    + Person.username + "' AND nursePassword = '" + this.password + "'";

    public String getNurselogin() {
        return nurselogin;
    }
    
    public boolean NurseCreateAccount(  String nurseID, 
                                        String nurseName, 
                                        String gender,
                                        String nurseEmail,
                                        String nurseUsername,
                                        String nursePassword, 
                                        String nursePhoneNo, 
                                        String nurseSalary){
    Connect db = new Connect();
    Connection con = db.getConnection();
    try{
    String NurseCreateAcc= "INSERT INTO Nurse VALUES ("
    + nurseID + ", '" + nurseName + "', '" + gender + "', '" + nurseEmail + "', '" + nurseUsername + "', '" 
    + nursePassword + "'," + nursePhoneNo + ", " + nurseSalary + ")";

    Statement stmt = con.createStatement();
    stmt.executeUpdate(NurseCreateAcc);
    return true;
     }
    catch(Exception E){
    E.printStackTrace();
    E.getCause();
        }
    return false;

        }
    }


