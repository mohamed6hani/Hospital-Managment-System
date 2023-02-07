package com.example.hospital_management_system;

import java.sql.*;

public class Doctor extends Person{

    Doctor(String username, String password) {
    super(username, password);
    }
    Doctor(){}

    private final String doctorlogin =  "SELECT count(1) FROM Doctor WHERE doctorUsername = '"
    + Person.username + "' AND doctorPassword = '" + this.password + "'";

    public String getDoctorlogin() {
        return doctorlogin;
    }

    public boolean DoctorCreateAcc( String doctorID, 
                                    String doctorName, 
                                    String gender,
                                    String doctorEmail, 
                                    String doctorPassword, 
                                    String doctorPhoneNo,
                                    String doctorUsername,
                                    String doctorSalary,
                                    String specialize){

        Connect db = new Connect();
        Connection con = db.getConnection();
        try{

            String doctorCreateAcc = "INSERT INTO hospital.Doctor VALUES (" + doctorID + ", '" + specialize + "', '"
                    + doctorName + "', '" + gender + "', '" + doctorEmail + "', '" + doctorUsername + "', '"
                    + doctorPassword + "', " + doctorPhoneNo + ", " + doctorSalary + ")";
            Statement stmt = con.createStatement();
            stmt.executeUpdate(doctorCreateAcc);
            return true;
        }
        catch(Exception e){
            e.printStackTrace();
            e.getCause();
        }
        return false;
    }
    
}
