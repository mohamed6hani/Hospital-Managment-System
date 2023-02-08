package com.example.hospital_management_system;

import java.sql.*;

public class Patient extends Person{
    // Constructor //

    Patient(String username, String password) {
        super(username, password);
    }

    private final String Patientlogin = "SELECT count(1) FROM Patient WHERE patientUsername = '"
    + username +"' AND patientPassword = '" + password +"'";
    
    public Patient(){}

    public String getPatientlogin(){
        
        return Patientlogin;
    }

    public boolean PatientCreateAcc(String patientID, 
                                    String patientName,
                                    String gender,
                                    String patientEmail, 
                                    String patientPassword, 
                                    String patientPhoneNo,
                                    String patientUsername,
                                    String patientAddress,
                                    String patientIssue,
                                    String patientBloodGroup){

        Connect db = new Connect();
        Connection con = db.getConnection();
        try{
            String PatientCreateAcc= "INSERT INTO Patient VALUES ("
            + patientID + ", '" + patientName + "', '" + gender + "', '" + patientEmail + "', '" + patientUsername + "', '" 
            + patientPassword + "'," + patientPhoneNo + ", '" + patientAddress + "', '" + patientIssue + "', '" + patientBloodGroup +"')";

            Statement stmt = con.createStatement();
            stmt.executeUpdate(PatientCreateAcc);
            return true;
        }
        catch(Exception e){
            e.printStackTrace();
            e.getCause();
        }
        return false;
    }

    
    
}

